// State Management
        let masteredTools = new Set();
        let currentTool = null;
        
        // --- QUIZ STATE ---
        let currentQuizIndex = 0;
        let currentQuizScore = 0;
        
         

        // Initialize App
        function initApp() {
            checkLoginStatus();
            renderGrid();
            updateProgress();
            window.addEventListener('resize', handleResize);
        }
        
        function handleResize() {
            const canvas = document.getElementById('confetti');
            if (!canvas.classList.contains('hidden')) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
            }
        }

        // Sistem Login & Validasi
        function checkLoginStatus() {
            const userData = localStorage.getItem('gfe_user');
            if (userData) {
                const user = JSON.parse(userData);
                const savedProgress = localStorage.getItem('gfe_progress');
                if (savedProgress) {
                    masteredTools = new Set(JSON.parse(savedProgress));
                }
                showApp(user.nama);
            }
            
            document.getElementById('login-form').addEventListener('submit', function(e) {
                e.preventDefault(); 
                const nama = document.getElementById('input-nama').value.trim();
                const sekolah = document.getElementById('input-sekolah').value.trim();
                const kecamatan = document.getElementById('input-kecamatan').value.trim();
                const guru = document.getElementById('input-guru').value.trim();
                const kelas = document.getElementById('input-kelas').value.trim();
                
                if(nama && sekolah && kecamatan && guru && kelas) {
                    const user = { nama, sekolah, kecamatan, guru, kelas };
                    localStorage.setItem('gfe_user', JSON.stringify(user)); 
                    
                    masteredTools = new Set();
                    localStorage.removeItem('gfe_progress');
                    sendDataToSpreadsheet('Registrasi Awal');
                    showApp(nama);
                }
            });
        }

        function showApp(nama) {
            document.getElementById('login-section').classList.add('hidden');
            const appSection = document.getElementById('app-section');
            appSection.classList.remove('hidden');
            document.getElementById('user-greeting').innerText = `Halo, ${nama}!`;
            
            const initial = nama ? nama.charAt(0).toUpperCase() : 'U';
            document.getElementById('avatar-initial').innerText = initial;
            document.getElementById('dropdown-name').innerText = nama || 'User';
            
            setTimeout(() => {
                appSection.classList.remove('opacity-0');
            }, 50);
        }

        // Render Grid
        function renderGrid() {
            const grid = document.getElementById('tools-grid');
            grid.innerHTML = '';

            gfeData.forEach((tool, index) => {
                const isMastered = masteredTools.has(tool.id);
                const delay = index * 50; 
                
                const card = document.createElement('div');
                card.className = `group bg-gradient-to-br ${tool.gradient} rounded-2xl sm:rounded-3xl p-5 sm:p-6 cursor-pointer card-hover relative overflow-hidden animate-[modalFadeIn_0.6s_ease-out_forwards] flex flex-col h-full shadow-md border-2 border-white`;
                card.style.animationDelay = `${delay}ms`;
                card.style.opacity = '0';
                card.onclick = () => openToolModal(tool.id);

                card.innerHTML = `
                    <div class="relative z-10 flex-1 flex flex-col">
                        <div class="flex justify-between items-start mb-4 sm:mb-5">
                            <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/90 ${tool.color} flex items-center justify-center text-2xl sm:text-3xl shadow-sm border border-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110 shrink-0">
                                <i class="fas ${tool.icon}"></i>
                            </div>
                            ${isMastered ? `
                            <div class="text-google-yellow text-2xl sm:text-3xl badge-unlocked drop-shadow-md group-hover:scale-125 transition-transform duration-300" title="Misi Selesai">
                                <i class="fas fa-certificate relative flex items-center justify-center">
                                    <i class="fas fa-check absolute text-[12px] sm:text-[14px] text-white z-10"></i>
                                </i>
                            </div>` : `
                            <div class="text-gray-400 text-lg sm:text-xl bg-white/60 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform duration-300 shrink-0" title="Misi Belum Selesai">
                                <i class="fas fa-lock text-xs sm:text-sm"></i>
                            </div>`}
                        </div>
                        <h3 class="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 tracking-tight group-hover:translate-x-1 transition-transform duration-300">${tool.title}</h3>
                        <p class="text-gray-700 text-xs sm:text-sm mb-5 sm:mb-6 flex-1 font-semibold leading-relaxed group-hover:text-gray-900 transition-colors">${tool.desc}</p>
                        
                        <div class="w-full ${isMastered ? 'bg-white/80 text-google-green border-white' : 'bg-white text-google-blue border-white shadow-soft'} border text-center py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg overflow-hidden relative backdrop-blur-sm mt-auto">
                            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                            <span class="relative z-10 flex items-center justify-center gap-2">
                                ${isMastered ? 'Materi Dikuasai <i class="fas fa-check-circle group-hover:scale-110 transition-transform"></i>' : 'Mulai Misi <i class="fas fa-arrow-right transition-transform group-hover:translate-x-2"></i>'}
                            </span>
                        </div>
                    </div>
                `;
                
                if (isMastered) {
                    card.classList.add('border-t-4', 'border-t-google-green');
                } else {
                    card.classList.add('border-t-4', `border-t-${tool.color.split('-')[1]}-400`);
                }

                grid.appendChild(card);
            });
        }

        

        // Open Modal
        function openToolModal(id) {
            currentTool = gfeData.find(t => t.id === id);
            const isMastered = masteredTools.has(id);
            const modalBackdrop = document.getElementById('modal-backdrop');
            const modalContent = document.getElementById('modal-content');
            
            modalContent.innerHTML = `
                <!-- Header Modal -->
                <div class="bg-gradient-to-r ${currentTool.gradient} px-4 py-3 sm:px-6 sm:py-5 border-b border-white flex justify-between items-center sticky top-0 z-20 shrink-0">
                    <div class="flex items-center gap-3 sm:gap-4">
                        <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/90 ${currentTool.color} flex items-center justify-center text-xl sm:text-2xl shadow-sm border border-white shrink-0">
                            <i class="fas ${currentTool.icon}"></i>
                        </div>
                        <div>
                            <h3 class="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight leading-none mb-1 sm:mb-0">${currentTool.title}</h3>
                            <p class="text-[10px] sm:text-xs font-bold text-gray-600 uppercase tracking-wider">Modul Pembelajaran</p>
                        </div>
                    </div>
                    <button onclick="closeModal()" class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/60 text-gray-600 hover:bg-white hover:text-red-500 hover:rotate-90 transition-all duration-300 flex items-center justify-center focus:outline-none shadow-sm shrink-0 ml-2">
                        <i class="fas fa-times text-sm sm:text-lg"></i>
                    </button>
                </div>

                <!-- Body Modal (Scrollable) -->
                <div class="p-4 sm:p-6 md:p-8 overflow-y-auto bg-gray-50/50 flex-1 w-full" id="modal-body-scroll">
                    ${currentTool.videoEmbedUrl ? `
                        <!-- Video Player Section -->
                        <div class="mb-6 sm:mb-8 rounded-xl sm:rounded-2xl overflow-hidden shadow-soft border border-gray-200/60 aspect-video w-full bg-slate-900 group relative hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                            <iframe class="w-full h-full relative z-10" src="${currentTool.videoEmbedUrl}" title="Video Pembelajaran ${currentTool.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                        </div>
                    ` : ''}
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <!-- Langkah -->
                        <div class="bg-gradient-to-br ${currentTool.gradient} p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white shadow-sm relative overflow-hidden group/box transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div class="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/40 rounded-full blur-xl -z-10 group-hover/box:scale-150 transition-transform duration-700"></div>
                            <h4 class="font-extrabold text-gray-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 text-base sm:text-lg">
                                <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/80 ${currentTool.color} flex items-center justify-center group-hover/box:rotate-12 group-hover/box:scale-110 transition-all shadow-sm shrink-0"><i class="fas fa-compass text-sm sm:text-base"></i></div>
                                Cara Penggunaan
                            </h4>
                            <ul class="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-gray-800 font-semibold relative z-10">
                                ${currentTool.steps.map(step => `
                                    <li class="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-lg sm:rounded-xl hover:bg-white/60 hover:shadow-sm transition-all duration-300 hover:translate-x-1 sm:hover:translate-x-2 cursor-default border border-transparent hover:border-white/50 group/item">
                                        <div class="mt-0.5 bg-white ${currentTool.color} rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-125 transition-transform"><i class="fas fa-check text-[8px] sm:text-[10px]"></i></div>
                                        <span class="leading-relaxed flex-1">${step}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        
                        <!-- Manfaat -->
                        <div class="bg-gradient-to-tl ${currentTool.gradient} p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white shadow-sm relative overflow-hidden group/box transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <div class="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/40 rounded-full blur-xl -z-10 group-hover/box:scale-150 transition-transform duration-700"></div>
                            <h4 class="font-extrabold text-gray-900 flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 text-base sm:text-lg">
                                <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white/80 ${currentTool.color} flex items-center justify-center group-hover/box:-rotate-12 group-hover/box:scale-110 transition-all shadow-sm shrink-0"><i class="fas fa-star text-sm sm:text-base"></i></div>
                                Manfaat Utama
                            </h4>
                            <ul class="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-gray-800 font-semibold relative z-10">
                                ${currentTool.benefits.map(benefit => `
                                    <li class="flex items-start gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-lg sm:rounded-xl hover:bg-white/60 hover:shadow-sm transition-all duration-300 hover:translate-x-1 sm:hover:translate-x-2 cursor-default border border-transparent hover:border-white/50 group/item">
                                        <div class="mt-0.5 bg-white ${currentTool.color} rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-125 transition-transform"><i class="fas fa-lightbulb text-[8px] sm:text-[10px]"></i></div>
                                        <span class="leading-relaxed flex-1">${benefit}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    </div>
                    
                    <!-- Tombol Akses Langsung -->
                    <div class="mt-6 sm:mt-8 mb-2 sm:mb-4 flex justify-center w-full">
                        <a href="${currentTool.url}" target="_blank" rel="noopener noreferrer" class="group/btn w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-3.5 bg-white border-2 border-gray-200 text-gray-700 hover:text-google-blue hover:border-google-blue rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base shadow-sm transition-all hover:shadow-[0_4px_0_0_#4285F4] sm:hover:shadow-[0_6px_0_0_#4285F4] hover:-translate-y-1 sm:hover:-translate-y-2 active:translate-y-0 active:shadow-none focus:outline-none">
                            <i class="fas fa-external-link-alt group-hover/btn:rotate-12 group-hover/btn:scale-110 transition-transform duration-300"></i> Buka ${currentTool.title}
                        </a>
                    </div>
                    
                    ${isMastered ? `
                        <div class="mt-5 sm:mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-4 sm:p-5 rounded-xl sm:rounded-2xl text-center flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                            <div class="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-google-green text-xl sm:text-2xl shrink-0">
                                <i class="fas fa-award"></i>
                            </div>
                            <div class="text-center sm:text-left">
                                <p class="font-extrabold text-green-800 text-base sm:text-lg">Badge Dikuasai!</p>
                                <p class="text-xs sm:text-sm text-green-600 font-medium">Anda telah menyelesaikan misi ini dengan baik.</p>
                            </div>
                        </div>
                    ` : ''}
                </div>

                <!-- Footer Modal -->
                <div class="bg-white px-4 py-3 sm:px-6 sm:py-5 border-t border-gray-100 sticky bottom-0 z-20 shrink-0">
                    ${!isMastered ? `
                        <button onclick="startQuiz()" class="w-full sm:w-auto sm:float-right bg-gradient-to-r from-google-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-all shadow-glow-blue hover:shadow-lg hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2 sm:gap-3">
                            <span class="hidden sm:inline">Mulai Kuis Tantangan (10 Soal)</span>
                            <span class="sm:hidden">Mulai Kuis (10 Soal)</span>
                            <i class="fas fa-gamepad text-base sm:text-lg"></i>
                        </button>
                    ` : `
                        <button onclick="closeModal()" class="w-full sm:w-auto sm:float-right bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-base transition-colors flex items-center justify-center">
                            Tutup Modul
                        </button>
                    `}
                    <div class="clear-both hidden sm:block"></div>
                </div>
            `;

            modalBackdrop.classList.remove('hidden');
            modalContent.classList.remove('hidden');
        }

        // --- SISTEM KUIS BARU (10 SOAL) ---
        function startQuiz() {
            currentQuizIndex = 0;
            currentQuizScore = 0;
            renderQuizQuestion();
        }

        function renderQuizQuestion() {
            const modalContent = document.getElementById('modal-content');
            const totalQuestions = currentTool.quiz.length;
            const qData = currentTool.quiz[currentQuizIndex];
            const progressPercent = ((currentQuizIndex) / totalQuestions) * 100;
            
            let optionsHtml = qData.options.map((opt, index) => `
                <button onclick="checkAnswer(${index})" class="quiz-option w-full text-left bg-white border-2 border-gray-200 hover:border-google-blue hover:bg-blue-50 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl font-semibold text-gray-700 transition-all focus:outline-none mb-3 sm:mb-4 group flex items-start sm:items-center gap-3 sm:gap-4 hover:shadow-[0_4px_0_0_#4285F4] hover:-translate-y-1 active:translate-y-0 active:shadow-none text-sm sm:text-base">
                    <span class="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gray-100 group-hover:bg-google-blue group-hover:text-white flex items-center justify-center font-bold text-sm sm:text-lg transition-colors border border-gray-200 group-hover:border-transparent shrink-0 mt-0.5 sm:mt-0">
                        ${String.fromCharCode(65 + index)}
                    </span>
                    <span class="leading-relaxed pt-1 sm:pt-0">${opt}</span>
                </button>
            `).join('');

            modalContent.innerHTML = `
                <div class="bg-gradient-to-r from-google-blue to-blue-600 text-white px-4 py-3 sm:px-6 sm:py-4 flex flex-col z-20 relative overflow-hidden shrink-0">
                    <div class="flex justify-between items-center mb-2 sm:mb-3">
                        <div class="flex items-center gap-2 sm:gap-3">
                            <div class="bg-white/20 p-1.5 sm:p-2 rounded-lg backdrop-blur-sm shrink-0">
                                <i class="fas fa-question-circle text-base sm:text-xl"></i>
                            </div>
                            <h3 class="text-base sm:text-xl font-bold tracking-tight truncate pr-2">Kuis: ${currentTool.title}</h3>
                        </div>
                        <button onclick="openToolModal('${currentTool.id}')" class="text-white/80 hover:text-white hover:bg-white/10 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all text-xs sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 shrink-0">
                            <i class="fas fa-times"></i> <span class="hidden sm:inline">Batal</span>
                        </button>
                    </div>
                    
                    <!-- Kuis Progress Bar -->
                    <div class="flex items-center gap-2 sm:gap-3 mt-1">
                        <span class="text-xs sm:text-sm font-bold text-blue-100 whitespace-nowrap">Soal ${currentQuizIndex + 1}/${totalQuestions}</span>
                        <div class="w-full h-1.5 sm:h-2 bg-blue-800/50 rounded-full overflow-hidden">
                            <div class="h-full bg-google-yellow quiz-progress-bar rounded-full" style="width: ${progressPercent}%"></div>
                        </div>
                    </div>
                </div>

                <div class="p-4 sm:p-6 md:p-10 bg-slate-50 flex-1 overflow-y-auto w-full">
                    <div class="max-w-3xl mx-auto">
                        <h4 class="text-base sm:text-xl md:text-2xl font-bold text-gray-900 mb-5 sm:mb-8 leading-snug tracking-tight text-center bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">${qData.q}</h4>
                        <div id="quiz-options" class="space-y-0">
                            ${optionsHtml}
                        </div>
                        <div id="quiz-feedback" class="hidden mt-4 sm:mt-6 p-4 sm:p-5 rounded-xl sm:rounded-2xl text-center"></div>
                    </div>
                </div>
            `;
        }

        function checkAnswer(selectedIndex) {
            const qData = currentTool.quiz[currentQuizIndex];
            const feedback = document.getElementById('quiz-feedback');
            const optionsDiv = document.getElementById('quiz-options');
            const buttons = optionsDiv.querySelectorAll('.quiz-option');
            
            // Disable buttons
            buttons.forEach(btn => {
                btn.disabled = true;
                btn.classList.remove('hover:-translate-y-1', 'hover:shadow-[0_4px_0_0_#4285F4]', 'hover:bg-blue-50', 'hover:border-google-blue');
                btn.classList.add('opacity-70');
            });

            const isCorrect = (selectedIndex === qData.ans);

            if (isCorrect) {
                currentQuizScore++;
                const selectedBtn = buttons[selectedIndex];
                selectedBtn.classList.remove('opacity-70', 'border-gray-200');
                selectedBtn.classList.add('border-google-green', 'bg-green-50', 'ring-4', 'ring-green-100');
                selectedBtn.querySelector('span').classList.replace('bg-gray-100', 'bg-google-green');
                selectedBtn.querySelector('span').classList.add('text-white');
                
                feedback.innerHTML = `<h5 class="text-lg sm:text-xl font-bold text-google-green flex items-center justify-center gap-2"><i class="fas fa-check-circle"></i> Jawaban Benar!</h5>`;
                feedback.className = 'mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl text-center bg-green-50 border border-green-200 block animate-[modalFadeIn_0.3s_ease_forwards]';
            } else {
                // Salah
                const selectedBtn = buttons[selectedIndex];
                selectedBtn.classList.remove('opacity-70', 'border-gray-200');
                selectedBtn.classList.add('border-google-red', 'bg-red-50', 'animate-pulse');
                selectedBtn.querySelector('span').classList.replace('bg-gray-100', 'bg-google-red');
                selectedBtn.querySelector('span').classList.add('text-white');

                // Tunjukkan yang benar
                const correctBtn = buttons[qData.ans];
                correctBtn.classList.remove('opacity-70', 'border-gray-200');
                correctBtn.classList.add('border-google-green', 'bg-green-50');
                
                feedback.innerHTML = `<h5 class="text-lg sm:text-xl font-bold text-google-red flex items-center justify-center gap-2"><i class="fas fa-times-circle"></i> Kurang Tepat!</h5>`;
                feedback.className = 'mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl text-center bg-red-50 border border-red-200 block animate-[modalFadeIn_0.3s_ease_forwards]';
            }

            // Lanjut ke soal berikutnya atau selesai setelah jeda singkat
            setTimeout(() => {
                currentQuizIndex++;
                if (currentQuizIndex < currentTool.quiz.length) {
                    renderQuizQuestion();
                } else {
                    finishQuiz();
                }
            }, 1500); // Jeda 1.5 detik
        }

        function finishQuiz() {
            const modalContent = document.getElementById('modal-content');
            const totalQuestions = currentTool.quiz.length;
            const passingScore = 7; // KKM 70%
            const isPassed = currentQuizScore >= passingScore;

            if (isPassed) {
                // LULUS
                modalContent.innerHTML = `
                    <div class="p-6 sm:p-8 md:p-12 text-center bg-white rounded-2xl sm:rounded-3xl relative overflow-hidden flex-1 flex flex-col justify-center items-center w-full">
                        <div class="absolute inset-0 bg-gradient-to-b from-green-50 to-white -z-10"></div>
                        <div class="w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-inner badge-unlocked">
                            <i class="fas fa-award text-4xl sm:text-5xl text-google-green"></i>
                        </div>
                        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Selamat! Anda Lulus.</h2>
                        <p class="text-gray-600 mb-4 sm:mb-6 font-medium text-base sm:text-lg">Skor Anda: <strong class="text-google-green text-xl sm:text-2xl">${currentQuizScore}/${totalQuestions}</strong></p>
                        <p class="text-green-600 font-semibold bg-green-50 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-green-200 mb-6 sm:mb-8 text-sm sm:text-base w-full">
                            Anda berhasil menguasai materi ${currentTool.title} dan mendapatkan Badge Keahlian!
                        </p>
                        <button onclick="closeModalAndCheckWin()" class="w-full sm:w-auto bg-google-green hover:bg-green-600 text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all shadow-lg hover:-translate-y-1 focus:outline-none flex items-center justify-center gap-2 sm:gap-3 mx-auto text-sm sm:text-base">
                            Lanjut ke Misi Berikutnya <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                `;
                
                masteredTools.add(currentTool.id);
                localStorage.setItem('gfe_progress', JSON.stringify(Array.from(masteredTools)));
                updateProgress();
                sendDataToSpreadsheet(currentTool.title);

            } else {
                // GAGAL
                modalContent.innerHTML = `
                    <div class="p-6 sm:p-8 md:p-12 text-center bg-white rounded-2xl sm:rounded-3xl relative overflow-hidden flex-1 flex flex-col justify-center items-center w-full">
                        <div class="absolute inset-0 bg-gradient-to-b from-red-50 to-white -z-10"></div>
                        <div class="w-20 h-20 sm:w-24 sm:h-24 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4 sm:mb-6 shadow-inner">
                            <i class="fas fa-book-open text-4xl sm:text-5xl text-google-red"></i>
                        </div>
                        <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">Perlu Belajar Lagi</h2>
                        <p class="text-gray-600 mb-4 sm:mb-6 font-medium text-base sm:text-lg">Skor Anda: <strong class="text-google-red text-xl sm:text-2xl">${currentQuizScore}/${totalQuestions}</strong></p>
                        <p class="text-red-600 font-semibold bg-red-50 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-red-200 mb-6 sm:mb-8 text-sm sm:text-base w-full">
                            Syarat kelulusan adalah minimal menjawab 7 soal dengan benar. Silakan pelajari materi kembali.
                        </p>
                        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full justify-center">
                            <button onclick="openToolModal('${currentTool.id}')" class="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-colors focus:outline-none flex items-center justify-center gap-2 text-sm sm:text-base">
                                <i class="fas fa-arrow-left"></i> Baca Materi
                            </button>
                            <button onclick="startQuiz()" class="w-full sm:w-auto bg-google-blue hover:bg-blue-600 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all shadow-lg hover:-translate-y-1 focus:outline-none flex items-center justify-center gap-2 text-sm sm:text-base">
                                <i class="fas fa-redo"></i> Coba Kuis Lagi
                            </button>
                        </div>
                    </div>
                `;
            }
        }

        function closeModalAndCheckWin() {
            closeModal();
            renderGrid();
            checkWin();
        }

        

        function updateProgress() {
            const count = masteredTools.size;
            const total = gfeData.length; 
            const percentage = (count / total) * 100;
            
            document.getElementById('progress-bar').style.width = `${percentage}%`;
            document.getElementById('score-text').innerText = `${count}/${total}`;
            
            const levelText = document.getElementById('level-text');
            if (count === 0) levelText.innerText = 'Pemula';
            else if (count <= 3) levelText.innerText = 'Eksplorator';
            else if (count <= 6) levelText.innerText = 'Praktisi';
            else if (count <= 9) levelText.innerText = 'Kandidat Ahli';
            else levelText.innerText = 'Desainer Digital';
        }

        function checkWin() {
            if (masteredTools.size === gfeData.length) {
                setTimeout(showVictory, 500);
            }
        }

        function showVictory() {
            fireConfetti();
            const modalBackdrop = document.getElementById('modal-backdrop');
            const modalContent = document.getElementById('modal-content');
            
            modalContent.innerHTML = `
                <div class="p-6 sm:p-8 md:p-12 text-center bg-white rounded-2xl sm:rounded-3xl relative overflow-hidden w-full">
                    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg bg-gradient-to-tr from-google-blue/20 via-google-red/10 to-google-yellow/20 blur-3xl -z-10 rounded-full"></div>
                    <div class="absolute top-0 left-0 w-full h-1.5 sm:h-2 bg-gradient-to-r from-google-blue via-google-red to-google-yellow"></div>
                    
                    <div class="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-full flex items-center justify-center mb-6 sm:mb-8 shadow-xl badge-unlocked border-4 border-white relative">
                        <i class="fas fa-trophy text-5xl sm:text-6xl text-google-yellow drop-shadow-md"></i>
                        <div class="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-google-blue text-white w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold border-2 border-white text-xs sm:text-base">
                            <i class="fas fa-star"></i>
                        </div>
                    </div>
                    
                    <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2 sm:mb-3 tracking-tight">Luar Biasa!</h2>
                    <h3 class="text-lg sm:text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-purple-600 mb-4 sm:mb-6">Anda Resmi Menjadi Desainer Pembelajaran Digital</h3>
                    <p class="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-10 max-w-lg mx-auto font-medium leading-relaxed px-2">
                        Anda telah berhasil menguasai seluruh ekosistem Google for Education dengan melewati 100 soal evaluasi. Saatnya bawa perubahan luar biasa ke ruang kelas Anda!
                    </p>
                    
                    <button onclick="closeModal(); document.getElementById('confetti').classList.add('hidden')" class="w-full sm:w-auto bg-gray-900 hover:bg-black text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold transition-all transform hover:-translate-y-1 shadow-[0_6px_0_0_rgba(0,0,0,0.2)] hover:shadow-[0_4px_0_0_rgba(0,0,0,0.2)] active:translate-y-1 active:shadow-none text-sm sm:text-lg flex items-center justify-center gap-2 sm:gap-3 mx-auto">
                        Mulai Berkarya <i class="fas fa-rocket text-yellow-400"></i>
                    </button>
                </div>
            `;
            
            modalBackdrop.classList.remove('hidden');
            modalContent.classList.remove('hidden');
        }

        function closeModal() {
            const modalBackdrop = document.getElementById('modal-backdrop');
            const modalContent = document.getElementById('modal-content');
            
            modalContent.classList.remove('modal-enter');
            modalContent.classList.add('hidden');
            modalBackdrop.classList.add('hidden');
            currentTool = null;
        }

        function toggleDropdown() {
            const dropdown = document.getElementById('avatar-dropdown');
            if (dropdown.classList.contains('invisible')) {
                dropdown.classList.remove('invisible', 'opacity-0', 'scale-95');
                dropdown.classList.add('opacity-100', 'scale-100');
            } else {
                closeDropdown();
            }
        }

        function closeDropdown() {
            const dropdown = document.getElementById('avatar-dropdown');
            dropdown.classList.add('invisible', 'opacity-0', 'scale-95');
            dropdown.classList.remove('opacity-100', 'scale-100');
        }

        function openLogoutModal() {
            closeDropdown();
            document.getElementById('logout-modal').classList.remove('hidden');
        }

        function closeLogoutModal() {
            document.getElementById('logout-modal').classList.add('hidden');
        }

        function confirmLogout() {
            localStorage.removeItem('gfe_user');
            localStorage.removeItem('gfe_progress');
            window.location.reload(); 
        }

        document.addEventListener('click', function(e) {
            const avatarContainer = document.getElementById('avatar-container');
            if (avatarContainer && !avatarContainer.contains(e.target)) {
                closeDropdown();
            }
        });

        document.getElementById('modal-backdrop').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
        
        document.getElementById('logout-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeLogoutModal();
            }
        });

        // Advanced Confetti
        function fireConfetti() {
            const canvas = document.getElementById('confetti');
            canvas.classList.remove('hidden');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            const ctx = canvas.getContext('2d');
            const pieces = [];
            const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#A142F4', '#24C1E0'];

            for (let i = 0; i < 200; i++) {
                pieces.push({
                    x: canvas.width / 2,
                    y: canvas.height / 2 + 100,
                    vx: (Math.random() - 0.5) * 25,
                    vy: (Math.random() - 1) * 25 - 5,
                    size: Math.random() * 12 + 6,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    rotation: Math.random() * 360,
                    rotationSpeed: (Math.random() - 0.5) * 15,
                    shape: Math.random() > 0.5 ? 'square' : 'circle'
                });
            }

            let animationId;
            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                let active = false;
                pieces.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.4; 
                    p.rotation += p.rotationSpeed;
                    
                    if (p.y < canvas.height + 20) active = true;

                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.rotation * Math.PI / 180);
                    ctx.fillStyle = p.color;
                    if (p.shape === 'square') { ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size); } 
                    else { ctx.beginPath(); ctx.arc(0, 0, p.size/2, 0, Math.PI * 2); ctx.fill(); }
                    ctx.restore();
                });
                if (active) { animationId = requestAnimationFrame(render); } 
                else { canvas.classList.add('hidden'); }
            }
            render();
            setTimeout(() => { cancelAnimationFrame(animationId); canvas.classList.add('hidden'); }, 6000);
        }

        window.onload = initApp;