/* ==========================================================================
           1. DADOS PADRÃO DO PORTFÓLIO, PASTAS EM NÍVEIS E CONFIGURAÇÕES INICIAIS
           ========================================================================== */
        const defaultGalleryData = [
            {
                id: "photo_nathan_1",
                order: 0,
                src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=100&w=2400&auto=format&fit=crop",
                category: "retratos",
                folderId: "folder_ensaio_nathan",
                categoryLabel: "Retratos",
                title: "Olhar & Direção — Nathan",
                story: "Retrato capturado no início da tarde aproveitando a luz lateral suave para destacar expressão e naturalidade.",
                class: "item-tall"
            },
            {
                id: "photo_nathan_2",
                order: 1,
                src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=100&w=2400&auto=format&fit=crop",
                category: "retratos",
                folderId: "folder_ensaio_nathan",
                categoryLabel: "Retratos",
                title: "Presença Urbana — Nathan",
                story: "Composição minimalista com profundidade de campo rasa e contraste editorial.",
                class: ""
            },
            {
                id: "photo_nathan_3",
                order: 2,
                src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=100&w=2400&auto=format&fit=crop",
                category: "retratos",
                folderId: "folder_ensaio_nathan",
                categoryLabel: "Retratos",
                title: "Sombra & Perfil — Nathan",
                story: "Estudo de luz e sombra valorizando traços e postura em enquadramento fechado.",
                class: "item-wide"
            },
            {
                id: "photo_aurora_1",
                order: 3,
                src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=100&w=2400&auto=format&fit=crop",
                category: "retratos",
                folderId: "folder_ensaio_aurora",
                categoryLabel: "Retratos",
                title: "Luz Natural — Aurora",
                story: "Retrato autoral explorando a suavidade da luz natural e a autenticidade da expressão.",
                class: "item-tall"
            },
            {
                id: "photo_2",
                order: 4,
                src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=100&w=2400&auto=format&fit=crop",
                category: "estudio",
                folderId: null,
                categoryLabel: "Estúdio",
                title: "Luz e Sombra",
                story: "Esquema de iluminação direcional em estúdio para esculpir contraste e profundidade.",
                class: "item-large"
            },
            {
                id: "photo_3",
                order: 5,
                src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=100&w=2400&auto=format&fit=crop",
                category: "casamentos",
                folderId: null,
                categoryLabel: "Casamentos",
                title: "O Silêncio do Abraço",
                story: "Registro documental espontâneo logo após a cerimônia, longe dos olhares dos convidados.",
                class: ""
            },
            {
                id: "photo_4",
                order: 6,
                src: "https://images.unsplash.com/photo-1554046920-90dcac824ba0?q=100&w=2400&auto=format&fit=crop",
                category: "estudio",
                folderId: null,
                categoryLabel: "Estúdio",
                title: "Foco Preciso",
                story: "Sessão minimalista em fundo neutro destacando expressão e postura.",
                class: ""
            },
            {
                id: "photo_5",
                order: 7,
                src: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=100&w=2400&auto=format&fit=crop",
                category: "editorial",
                folderId: null,
                categoryLabel: "Editorial",
                title: "Luzes da Metrópole",
                story: "Ensaio urbano noturno aproveitando reflexos e luzes ambientes da cidade.",
                class: "item-wide"
            },
            {
                id: "photo_6",
                order: 8,
                src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=100&w=2400&auto=format&fit=crop",
                category: "casamentos",
                folderId: null,
                categoryLabel: "Casamentos",
                title: "Promessa Dourada",
                story: "Golden hour no campo, capturando a cumplicidade genuína do casal.",
                class: "item-tall"
            },
            {
                id: "photo_8",
                order: 9,
                src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=100&w=2400&auto=format&fit=crop",
                category: "editorial",
                folderId: null,
                categoryLabel: "Editorial",
                title: "Horizonte Silencioso",
                story: "Composição ampla explorando a escala entre a natureza e o silêncio.",
                class: ""
            }
        ];

        const defaultSiteContent = {
            brandName: "Rickson",
            brandSub: "Fotografia",
            accentColor: "#d4af37",
            bgTone: "allblack",
            fontPair: "playfair-inter",
            galleryLayout: "layout-editorial",
            galleryGap: 24,
            cardRadius: 2,
            heroOverlay: 45,
            heroAlign: "left",
            floatingWa: false,
            heroEyebrow: "Retratos, Estúdio & Histórias Reais",
            heroTitle1: "A poesia silenciosa",
            heroTitle2: '<span class="italic text-neutral-300">do instante</span> eterno.',
            heroSubtitle: "Fotografia autoral focada na luz natural, direção sensível e na verdadeira essência de cada história.",
            heroCtaText: "Explorar Portfólio",
            galleryTitle: 'Galeria <span class="italic text-neutral-400">Selecionada</span>',
            heroBg: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=95&w=2400&auto=format&fit=crop",
            aboutImg: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=95&w=1400&auto=format&fit=crop",
            aboutTitle: 'Olá, eu sou o <span class="italic text-brand-400">Rickson.</span>',
            aboutP1: "Através da fotografia, encontrei uma forma de transformar sentimentos, momentos e detalhes em histórias que podem ser lembradas para sempre. Com o meu olhar fotográfico, busco registrar muito mais do que apenas imagens: procuro capturar emoções, conexões e a essência de cada instante.",
            aboutP2: "Meu objetivo é contar histórias verdadeiras e marcantes, eternizando momentos especiais de forma única e sensível. Cada ensaio é pensado para transmitir beleza, sentimento e autenticidade, criando memórias que poderão ser guardadas e revividas por gerações.",
            aboutP3: "Mais do que fotografar, quero realizar sonhos, transformar momentos simples em lembranças inesquecíveis e fazer com que cada pessoa se reconheça e se emocione ao ver sua própria história registrada.",
            aboutIg: "#",
            aboutPin: "#",
            whatsappNumber: "5511999999999",
            contactEmail: "contato@ricksonfotografia.com",
            contactSubtitle: "Preencha os detalhes ao lado para receber uma proposta personalizada por e-mail ou inicie uma conversa direta pelo WhatsApp com os dados já preenchidos.",
            footerCopy: "© 2026 Rickson Fotografia. Todos os direitos reservados.",
            sessionTypes: [
                "Retratos Individuais",
                "Ensaio em Estúdio",
                "Casamento",
                "Ensaio de Casal",
                "Editorial / Marca"
            ],
            allowCustomSessionType: true,
            customSessionLabel: "Outro (escrever...)",
            customSessionPlaceholder: "Ex: Formatura, Família...",
            customSessionMaxLen: 20,
            showSobre: true,
            showServicos: true,
            showDepoimentos: true,
            categories: [
                { id: "retratos", label: "Retratos", subtitle: "Coleção 01 • Identidade", desc: "Expressão, olhar e identidade organizados por pastas e ensaios individuais.", coverSrc: "", featured: true },
                { id: "estudio", label: "Estúdio", subtitle: "Coleção 02 • Luz & Sombra", desc: "Controle preciso de iluminação e estética atemporal em ambiente controlado.", coverSrc: "", featured: true },
                { id: "casamentos", label: "Casamentos", subtitle: "Coleção 03 • Histórias Reais", desc: "Histórias verdadeiras e conexões espontâneas eternizadas com sensibilidade.", coverSrc: "", featured: true },
                { id: "editorial", label: "Editorial", subtitle: "Coleção 04 • Narrativa Visual", desc: "Ensaios externos e urbanos com atmosfera cinematográfica.", coverSrc: "", featured: true }
            ],
            folders: [
                {
                    id: "folder_ensaios",
                    categoryId: "retratos",
                    parentId: null,
                    name: "Ensaios",
                    subtitle: "Pasta de Ensaios Individuais",
                    desc: "Seleção de ensaios autorais realizados em locações externas e luz natural.",
                    coverSrc: ""
                },
                {
                    id: "folder_ensaio_nathan",
                    categoryId: "retratos",
                    parentId: "folder_ensaios",
                    name: "Ensaio Nathan",
                    subtitle: "Retratos • Luz Natural",
                    desc: "Ensaio individual com foco em direção espontânea, contraste natural e retratos expressivos.",
                    coverSrc: ""
                },
                {
                    id: "folder_ensaio_aurora",
                    categoryId: "retratos",
                    parentId: "folder_ensaios",
                    name: "Ensaio Aurora",
                    subtitle: "Retratos • Editorial",
                    desc: "Sessão intimista destacando expressão, olhar e luz natural.",
                    coverSrc: ""
                }
            ],
            services: [
                { num: "01", title: "Retratos Autorais", desc: "Sessões individuais pensadas para revelar personalidade, elegância e naturalidade em cada enquadramento." },
                { num: "02", title: "Ensaios em Estúdio", desc: "Controle absoluto de luz e sombra para criar imagens atemporais com estética editorial refinada." },
                { num: "03", title: "Casamentos & Casais", desc: "Cobertura documental sensível, registrando emoções espontâneas e detalhes que contam a história do dia." },
                { num: "04", title: "Editorial & Marcas", desc: "Direção criativa e fotografia para marcas, artistas e projetos que buscam identidade visual marcante." }
            ],
            testimonials: [
                { text: "O Rickson tem uma sensibilidade rara. Me senti completamente à vontade durante todo o ensaio e o resultado superou qualquer expectativa.", author: "Mariana Costa — Ensaio de Retrato" },
                { text: "Cada foto do nosso casamento parece uma cena de cinema. Ele conseguiu capturar emoções que nem sabíamos que estavam acontecendo.", author: "Lucas & Fernanda — Casamento" },
                { text: "Direção impecável e entrega extremamente cuidadosa. As fotos transformaram a identidade visual da minha marca.", author: "Rafael Mendes — Editorial" }
            ]
        };

        let galleryData = JSON.parse(JSON.stringify(defaultGalleryData));
        let siteContent = JSON.parse(JSON.stringify(defaultSiteContent));
        let activeFilter = "albums";
        let activePublicFolderId = null;
        let currentFilteredPhotos = [];
        let currentLightboxIndex = 0;
        let isLightboxExpanded = false;
        let currentTestimonialIndex = 0;
        let activeAdminGalleryId = null;
        let activeAdminFolderId = null;

        let lbZoomScale = 1;
        let lbPanX = 0;
        let lbPanY = 0;
        const LB_MIN_ZOOM = 1;

const STUDIO_DB_NAME = "RicksonStudioDB";
        const STUDIO_STORE_NAME = "portfolio_state";
        const STUDIO_LS_FALLBACK = "rickson_studio_state_v1";
        const MAX_FEATURED_ALBUMS = 4;

        /* ==========================================================================
           CONEXÃO COM FIREBASE FIRESTORE (SINCRONIZAÇÃO ENTRE TODOS OS APARELHOS)
           ========================================================================== */
        const firebaseConfig = {
            apiKey: "AIzaSyDBQQsDQRE-r1xKr6saUbayxB4mDULdnvg",
            authDomain: "site-fotografia-fc316.firebaseapp.com",
            projectId: "site-fotografia-fc316",
            storageBucket: "site-fotografia-fc316.firebasestorage.app",
            messagingSenderId: "129869702431",
            appId: "1:129869702431:web:57287da394c336b8db3c2a",
            measurementId: "G-5NS4K49T0X"
        };

        let cloudDb = null;
        try {
            if (window.firebase) {
                if (!firebase.apps.length) {
                    firebase.initializeApp(firebaseConfig);
                }
                cloudDb = firebase.firestore();
            }
        } catch (err) {
            console.warn("Aviso ao iniciar Firebase:", err);
        }

        const FIRESTORE_CHUNK_SIZE = 700000;

        async function writeCloudLargeField(docId, fieldName, rawValue) {
            const str = String(rawValue || "");
            if (!cloudDb || str.length <= FIRESTORE_CHUNK_SIZE) {
                return { value: str, chunks: 0 };
            }
            const totalChunks = Math.ceil(str.length / FIRESTORE_CHUNK_SIZE);
            const writes = [];
            for (let i = 0; i < totalChunks; i++) {
                const slice = str.slice(i * FIRESTORE_CHUNK_SIZE, (i + 1) * FIRESTORE_CHUNK_SIZE);
                writes.push(
                    cloudDb.collection("media_chunks").doc(`${docId}_${fieldName}_${i}`).set({ data: slice })
                );
            }
            await Promise.all(writes);
            return { value: "", chunks: totalChunks };
        }

        async function readCloudLargeField(docId, fieldName, currentVal, chunksCount) {
            if (!cloudDb || !chunksCount || chunksCount <= 0) {
                return currentVal || "";
            }
            const reads = [];
            for (let i = 0; i < chunksCount; i++) {
                reads.push(
                    cloudDb.collection("media_chunks").doc(`${docId}_${fieldName}_${i}`).get()
                );
            }
            const snaps = await Promise.all(reads);
            return snaps.map(s => (s.exists ? (s.data().data || "") : "")).join("");
        }

        /* ==========================================================================
           2. UTILITÁRIOS DE HIERARQUIA DE PASTAS E PERSISTÊNCIA
           ========================================================================== */
        function escapeHtml(str) {
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function ensureFoldersStructure() {
            if (!Array.isArray(siteContent.folders)) {
                siteContent.folders = [];
            }
            const validCatIds = new Set((siteContent.categories || []).map(c => c.id));
            siteContent.folders = siteContent.folders.filter(f => f && f.id && validCatIds.has(f.categoryId));
            const validFolderIds = new Set(siteContent.folders.map(f => f.id));
            siteContent.folders.forEach(f => {
                if (f.parentId && !validFolderIds.has(f.parentId)) {
                    f.parentId = null;
                }
            });
            galleryData.forEach(p => {
                if (p.folderId && !validFolderIds.has(p.folderId)) {
                    p.folderId = null;
                }
                if (typeof p.folderId === 'undefined') {
                    p.folderId = null;
                }
            });
        }

        function normalizeAlbumFeaturedState() {
            if (!Array.isArray(siteContent.categories) || siteContent.categories.length === 0) {
                siteContent.categories = JSON.parse(JSON.stringify(defaultSiteContent.categories));
            }
            const hasExplicitFlag = siteContent.categories.some(c => typeof c.featured === 'boolean');
            if (!hasExplicitFlag) {
                siteContent.categories.forEach((c, idx) => {
                    c.featured = idx < MAX_FEATURED_ALBUMS;
                });
            } else {
                let count = 0;
                siteContent.categories.forEach(c => {
                    if (c.featured === true && count < MAX_FEATURED_ALBUMS) {
                        count++;
                    } else {
                        c.featured = false;
                    }
                });
            }
            ensureFoldersStructure();
        }

        function getFolderById(folderId) {
            if (!folderId) return null;
            return (siteContent.folders || []).find(f => f.id === folderId) || null;
        }

        function getFolderAncestors(folderId) {
            const chain = [];
            const visited = new Set();
            let curr = getFolderById(folderId);
            while (curr && !visited.has(curr.id)) {
                visited.add(curr.id);
                chain.unshift(curr);
                curr = curr.parentId ? getFolderById(curr.parentId) : null;
            }
            return chain;
        }

        function getDescendantFolderIds(folderId) {
            const result = [];
            const stack = [folderId];
            const visited = new Set();
            while (stack.length > 0) {
                const currId = stack.pop();
                if (visited.has(currId)) continue;
                visited.add(currId);
                result.push(currId);
                (siteContent.folders || [])
                    .filter(f => f.parentId === currId)
                    .forEach(child => stack.push(child.id));
            }
            return result;
        }

        function getFolderStats(folderId) {
            const childFolders = (siteContent.folders || []).filter(f => f.parentId === folderId);
            const allBranchIds = new Set(getDescendantFolderIds(folderId));
            const totalPhotos = galleryData.filter(p => p.folderId && allBranchIds.has(p.folderId)).length;
            const directPhotos = galleryData.filter(p => p.folderId === folderId).length;
            return {
                subFoldersCount: childFolders.length,
                directPhotos,
                totalPhotos
            };
        }

        function getCategoryTotalStats(categoryId) {
            const rootFoldersCount = (siteContent.folders || []).filter(f => f.categoryId === categoryId && !f.parentId).length;
            const totalPhotos = galleryData.filter(p => p.category === categoryId).length;
            return { rootFoldersCount, totalPhotos };
        }

        function getFolderCoverSrc(folderId, fallbackLabel = 'Pasta') {
            const folder = getFolderById(folderId);
            if (!folder) return `https://placehold.co/900x700/111111/d4af37?text=${encodeURIComponent(fallbackLabel)}`;
            if (folder.coverSrc) return folder.coverSrc;

            const directPhoto = galleryData.find(p => p.folderId === folderId);
            if (directPhoto?.src) return directPhoto.src;

            const childFolders = (siteContent.folders || []).filter(f => f.parentId === folderId);
            for (const child of childFolders) {
                const childCover = getFolderCoverSrc(child.id, child.name);
                if (childCover && !childCover.startsWith('https://placehold.co')) {
                    return childCover;
                }
            }
            return `https://placehold.co/900x700/111111/d4af37?text=${encodeURIComponent(folder.name || fallbackLabel)}`;
        }

        function getCategoryCoverSrc(category) {
            if (category.coverSrc) return category.coverSrc;
            const directPhoto = galleryData.find(p => p.category === category.id && !p.folderId);
            if (directPhoto?.src) return directPhoto.src;
            const anyPhoto = galleryData.find(p => p.category === category.id);
            if (anyPhoto?.src) return anyPhoto.src;
            const rootFolder = (siteContent.folders || []).find(f => f.categoryId === category.id && !f.parentId);
            if (rootFolder) {
                return getFolderCoverSrc(rootFolder.id, category.label);
            }
            return `https://placehold.co/1000x800/111111/d4af37?text=${encodeURIComponent(category.label)}`;
        }

        function getPhotoFullLocationPath(photo) {
            const cat = (siteContent.categories || []).find(c => c.id === photo.category);
            const catName = cat ? cat.label : (photo.categoryLabel || photo.category);
            if (!photo.folderId) return catName;
            const ancestors = getFolderAncestors(photo.folderId);
            if (ancestors.length === 0) return catName;
            return `${catName} › ${ancestors.map(f => f.name).join(' › ')}`;
        }

        function updateAdminArchiveStats() {
            const albumsEl = document.getElementById('stat-total-albums');
            const foldersEl = document.getElementById('stat-total-folders');
            const photosEl = document.getElementById('stat-total-photos');
            if (albumsEl) albumsEl.innerText = (siteContent.categories || []).length;
            if (foldersEl) foldersEl.innerText = (siteContent.folders || []).length;
            if (photosEl) photosEl.innerText = galleryData.length;
        }

        function loadEmbeddedState() {
            try {
                const embeddedEl = document.getElementById('cms-embedded-state');
                if (embeddedEl && embeddedEl.textContent.trim().length > 2) {
                    const parsed = JSON.parse(embeddedEl.textContent);
                    if (Array.isArray(parsed.galleryData) && parsed.galleryData.length > 0) {
                        galleryData = parsed.galleryData;
                    }
                    if (parsed.siteContent) {
                        siteContent = { ...defaultSiteContent, ...parsed.siteContent };
                    }
                }
            } catch (err) {}
            normalizeAlbumFeaturedState();
        }
        loadEmbeddedState();

        function openStudioDB() {
            return new Promise((resolve, reject) => {
                if (!window.indexedDB) {
                    reject(new Error("IndexedDB indisponível"));
                    return;
                }
                const request = indexedDB.open(STUDIO_DB_NAME, 1);
                request.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(STUDIO_STORE_NAME)) {
                        db.createObjectStore(STUDIO_STORE_NAME);
                    }
                };
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        }

        async function saveLocalCache() {
            const payload = { galleryData, siteContent };
            try {
                const db = await openStudioDB();
                await new Promise((resolve, reject) => {
                    const tx = db.transaction(STUDIO_STORE_NAME, "readwrite");
                    const store = tx.objectStore(STUDIO_STORE_NAME);
                    const req = store.put(payload, "current");
                    req.onsuccess = () => resolve(true);
                    req.onerror = () => reject(req.error);
                });
            } catch (err) {
                try {
                    localStorage.setItem(STUDIO_LS_FALLBACK, JSON.stringify(payload));
                } catch (e) {}
            }
        }

        async function loadLocalCache() {
            try {
                const db = await openStudioDB();
                return await new Promise((resolve) => {
                    const tx = db.transaction(STUDIO_STORE_NAME, "readonly");
                    const store = tx.objectStore(STUDIO_STORE_NAME);
                    const req = store.get("current");
                    req.onsuccess = () => {
                        const saved = req.result;
                        if (saved) {
                            if (Array.isArray(saved.galleryData) && saved.galleryData.length > 0) {
                                galleryData = saved.galleryData;
                            }
                            if (saved.siteContent) {
                                siteContent = { ...defaultSiteContent, ...saved.siteContent };
                            }
                            normalizeAlbumFeaturedState();
                            resolve(true);
                        } else {
                            resolve(false);
                        }
                    };
                    req.onerror = () => resolve(false);
                });
            } catch (err) {
                try {
                    const raw = localStorage.getItem(STUDIO_LS_FALLBACK);
                    if (raw) {
                        const saved = JSON.parse(raw);
                        if (Array.isArray(saved.galleryData) && saved.galleryData.length > 0) {
                            galleryData = saved.galleryData;
                        }
                        if (saved.siteContent) {
                            siteContent = { ...defaultSiteContent, ...saved.siteContent };
                        }
                        normalizeAlbumFeaturedState();
                        return true;
                    }
                } catch (e) {}
                return false;
            }
        }

        async function loadStateFromDB() {
            if (cloudDb) {
                try {
                    const [configSnap, photosSnap] = await Promise.all([
                        cloudDb.collection("portfolio").doc("config").get(),
                        cloudDb.collection("photos").get()
                    ]);

                    let hasCloudData = false;
                    let syncedPhotosFlag = false;

                    if (configSnap.exists) {
                        const cfg = configSnap.data();
                        if (cfg && cfg.siteContent) {
                            const restored = { ...defaultSiteContent, ...cfg.siteContent };
                            if (cfg.heroBgChunks > 0) {
                                restored.heroBg = await readCloudLargeField("config", "heroBg", restored.heroBg, cfg.heroBgChunks);
                            }
                            if (cfg.aboutImgChunks > 0) {
                                restored.aboutImg = await readCloudLargeField("config", "aboutImg", restored.aboutImg, cfg.aboutImgChunks);
                            }
                            siteContent = restored;
                            hasCloudData = true;
                            syncedPhotosFlag = !!cfg.hasSyncedPhotos;
                        }
                    }

                    if (!photosSnap.empty) {
                        const cloudPhotos = await Promise.all(
                            photosSnap.docs.map(async (doc) => {
                                const p = doc.data();
                                if (p.srcChunks > 0) {
                                    p.src = await readCloudLargeField(p.id || doc.id, "src", p.src, p.srcChunks);
                                }
                                delete p.srcChunks;
                                return p;
                            })
                        );
                        cloudPhotos.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
                        galleryData = cloudPhotos;
                        hasCloudData = true;
                    } else if (syncedPhotosFlag) {
                        galleryData = [];
                    }

                    if (hasCloudData) {
                        normalizeAlbumFeaturedState();
                        await saveLocalCache();
                        return true;
                    }
                } catch (err) {
                    console.warn("Erro ao buscar dados do Firebase, usando cache local:", err);
                }
            }

            return await loadLocalCache();
        }

        async function saveStateToDB() {
            await saveLocalCache();

            if (!cloudDb) return;

            try {
                // 1. Prepara e salva configurações e textos do site na nuvem
                const contentToSave = JSON.parse(JSON.stringify(siteContent));
                const heroPack = await writeCloudLargeField("config", "heroBg", contentToSave.heroBg);
                const aboutPack = await writeCloudLargeField("config", "aboutImg", contentToSave.aboutImg);
                contentToSave.heroBg = heroPack.value;
                contentToSave.aboutImg = aboutPack.value;

                await cloudDb.collection("portfolio").doc("config").set({
                    siteContent: contentToSave,
                    heroBgChunks: heroPack.chunks,
                    aboutImgChunks: aboutPack.chunks,
                    hasSyncedPhotos: true,
                    updatedAt: Date.now()
                });

                // 2. Remove do Firestore fotos que foram excluídas no painel
                const existingSnap = await cloudDb.collection("photos").get();
                const currentIds = new Set(galleryData.map(p => p.id));
                const deleteOps = [];
                existingSnap.forEach((doc) => {
                    if (!currentIds.has(doc.id)) {
                        deleteOps.push(doc.ref.delete());
                    }
                });
                if (deleteOps.length > 0) {
                    await Promise.all(deleteOps);
                }

                // 3. Salva cada foto atualizada no Firestore
                const photoOps = galleryData.map(async (photo, idx) => {
                    const photoCopy = { ...photo, order: idx };
                    const srcPack = await writeCloudLargeField(photoCopy.id, "src", photoCopy.src);
                    photoCopy.src = srcPack.value;
                    photoCopy.srcChunks = srcPack.chunks;
                    return cloudDb.collection("photos").doc(photoCopy.id).set(photoCopy);
                });
                await Promise.all(photoOps);
            } catch (err) {
                console.error("Erro ao salvar no Firebase:", err);
                showAdminToast("Atenção: não foi possível sincronizar com o Firebase.");
            }
        }

        async function persistGalleryData() {
            await saveStateToDB();
            if (activeFilter === 'albums') {
                renderAlbumsOverview();
            } else {
                openPublicAlbum(activeFilter, activePublicFolderId, false);
            }
            renderGalleryFilters();
            if (activeAdminGalleryId) {
                renderAdminInsideView();
            } else {
                renderAdminGalleriesOverview();
            }
            updateAdminArchiveStats();
        }

        async function persistSiteContent() {
            normalizeAlbumFeaturedState();
            await saveStateToDB();
            applyDesignToDOM();
            applySiteContentToDOM();
            renderGalleryFilters();
            if (activeFilter === 'albums') {
                renderAlbumsOverview();
            } else {
                openPublicAlbum(activeFilter, activePublicFolderId, false);
            }
            if (activeAdminGalleryId) {
                renderAdminInsideView();
            } else {

                renderAdminGalleriesOverview();
            }

            populatePhotoCategorySelect();
            updateAdminArchiveStats();

        }

        function readOriginalImageFile(file) {

            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const dataUrl = ev.target.result;
                    const img = new Image();
                    img.onload = () => resolve({ dataUrl, width: img.naturalWidth, height: img.naturalHeight });
                    img.onerror = () => resolve({ dataUrl, width: 0, height: 0 });
                    img.src = dataUrl;

                };

                reader.onerror = () => reject(new Error("Erro ao ler arquivo"));
                reader.readAsDataURL(file);
            });

        }

        /* ==========================================================================
           3. RENDERIZAÇÃO DE ÁLBUNS, PASTAS EM NÍVEIS E GALERIA NO SITE PÚBLICO
           ========================================================================== */
        function renderGalleryFilters() {
            const container = document.getElementById('gallery-filters');
            if (!container) return;

            const cats = siteContent.categories || defaultSiteContent.categories;
            const items = [
                { id: 'albums', label: 'Álbuns' },
                ...cats.map(c => ({ id: c.id, label: c.label })),
                { id: 'all', label: 'Todas as Fotos' }
            ];

            container.innerHTML = items.map(item => {
                const isActive = activeFilter === item.id;
                return `
                    <button type="button" onclick="${item.id === 'albums' ? 'backToPublicAlbums()' : `openPublicAlbum('${item.id}', null, false)`}"
                        class="min-h-[40px] whitespace-nowrap pb-2 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] border-b-2 transition-all ${isActive ? 'border-brand-500 text-white' : 'border-transparent text-neutral-500 hover:text-neutral-200'}">
                        ${escapeHtml(item.label)}
                    </button>
                `;
            }).join('');
        }

        function renderAlbumsOverview() {
            const albumsWrap = document.getElementById('albums-overview-wrapper');
            const detailWrap = document.getElementById('album-detail-wrapper');
            const grid = document.getElementById('albums-grid-container');
            if (!grid) return;

            if (albumsWrap) albumsWrap.classList.remove('hidden');
            if (detailWrap) detailWrap.classList.add('hidden');

            normalizeAlbumFeaturedState();
            const allCats = siteContent.categories || defaultSiteContent.categories;
            const mainAlbums = allCats.filter(c => c.featured === true).slice(0, MAX_FEATURED_ALBUMS);

            grid.className = 'albums-grid';

            if (mainAlbums.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full py-16 text-center border border-dashed border-neutral-800 rounded-sm">
                        <p class="font-serif text-xl text-neutral-300">Nenhum álbum principal definido.</p>
                        <p class="text-xs text-neutral-500 mt-1">Marque até 4 álbuns como Principais na Área Administrativa.</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = mainAlbums.map((album, idx) => {
                const stats = getCategoryTotalStats(album.id);
                const coverSrc = getCategoryCoverSrc(album);
                const countParts = [];
                if (stats.rootFoldersCount > 0) {
                    countParts.push(`${stats.rootFoldersCount} ${stats.rootFoldersCount === 1 ? 'pasta' : 'pastas'}`);
                }
                countParts.push(`${stats.totalPhotos} ${stats.totalPhotos === 1 ? 'foto' : 'fotos'}`);
                const countText = countParts.join(' • ');
                const subLabel = album.subtitle || `Coleção 0${idx + 1}`;
                const descText = album.desc || 'Explore esta seleção de fotografias autorais.';

                return `
                    <article onclick="openPublicAlbum('${album.id}', null, false)" class="group cursor-pointer bg-dark-100 border border-neutral-800/90 hover:border-brand-500/70 rounded-sm overflow-hidden transition-all duration-500 flex flex-col">
                        <div class="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-black">
                            <img src="${coverSrc}" alt="${escapeHtml(album.label)}"
                                onerror="this.src='https://placehold.co/1000x800/111111/d4af37?text=${encodeURIComponent(album.label)}'"
                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>

                            <span class="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 px-3 py-1 bg-black/80 backdrop-blur-sm border border-neutral-800 text-neutral-200 text-[10px] font-bold uppercase tracking-[0.18em] rounded-sm">
                                ${escapeHtml(countText)}
                            </span>

                            <div class="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 flex items-end justify-between gap-3">
                                <div class="min-w-0">
                                    <span class="block text-[10px] uppercase tracking-[0.24em] text-brand-400 font-bold mb-1 truncate">${escapeHtml(subLabel)}</span>
                                    <h3 class="font-serif text-2xl sm:text-3xl text-white font-light group-hover:text-brand-400 transition-colors truncate">${escapeHtml(album.label)}</h3>
                                </div>
                                <span class="w-10 h-10 rounded-full border border-white/30 group-hover:border-brand-500 group-hover:bg-brand-500 text-white group-hover:text-black flex items-center justify-center transition-all shrink-0">
                                    <i class="fa-solid fa-arrow-right text-xs"></i>
                                </span>
                            </div>
                        </div>

                        <div class="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-neutral-800/80 flex items-center justify-between gap-4 bg-[#070709]">
                            <p class="text-xs text-neutral-400 font-light line-clamp-1">${escapeHtml(descText)}</p>
                            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 shrink-0 group-hover:translate-x-1 transition-transform">
                                Abrir Álbum
                            </span>
                        </div>
                    </article>
                `;
            }).join('');
        }

        function openPublicAlbum(albumId, folderId = null, scrollToSection = false) {
            activeFilter = albumId;
            activePublicFolderId = (albumId === 'all' || albumId === 'albums') ? null : (folderId || null);
            renderGalleryFilters();

            const albumsWrap = document.getElementById('albums-overview-wrapper');
            const detailWrap = document.getElementById('album-detail-wrapper');
            const breadcrumbEl = document.getElementById('album-breadcrumb');
            const badgeEl = document.getElementById('album-detail-badge');
            const countEl = document.getElementById('album-detail-count');
            const titleEl = document.getElementById('album-detail-title');
            const descEl = document.getElementById('album-detail-desc');

            const subfoldersSection = document.getElementById('subfolders-section');
            const subfoldersHeading = document.getElementById('subfolders-heading');
            const subfoldersCountLabel = document.getElementById('subfolders-count-label');
            const subfoldersContainer = document.getElementById('subfolders-container');

            const photosDivider = document.getElementById('photos-section-divider');
            const grid = document.getElementById('gallery-container');

            if (albumsWrap) albumsWrap.classList.add('hidden');
            if (detailWrap) detailWrap.classList.remove('hidden');

            const cats = siteContent.categories || defaultSiteContent.categories;
            let childFolders = [];

            if (albumId === 'all') {
                currentFilteredPhotos = [...galleryData];
                if (breadcrumbEl) {
                    breadcrumbEl.innerHTML = `
                        <button type="button" onclick="backToPublicAlbums()" class="min-h-[32px] text-brand-500 hover:text-white transition-colors inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-arrow-left text-xs"></i> Álbuns
                        </button>
                        <span class="text-neutral-600">/</span>
                        <span class="text-white">Todas as Fotografias</span>
                    `;
                }
                if (badgeEl) badgeEl.innerText = "Acervo Completo";
                if (titleEl) titleEl.innerText = "Todas as Fotografias";
                if (descEl) descEl.innerText = "Visão completa de todos os ensaios e projetos publicados no portfólio.";
                if (countEl) countEl.innerText = `${currentFilteredPhotos.length} ${currentFilteredPhotos.length === 1 ? 'fotografia' : 'fotografias'}`;
            } else {
                const album = cats.find(c => c.id === albumId);
                const ancestors = activePublicFolderId ? getFolderAncestors(activePublicFolderId) : [];
                const activeFolder = ancestors.length > 0 ? ancestors[ancestors.length - 1] : null;
                if (!activeFolder) activePublicFolderId = null;

                if (breadcrumbEl) {
                    let crumbs = `
                        <button type="button" onclick="backToPublicAlbums()" class="min-h-[32px] text-brand-500 hover:text-white transition-colors inline-flex items-center gap-1.5">
                            <i class="fa-solid fa-arrow-left text-xs"></i> Álbuns
                        </button>
                        <span class="text-neutral-600">→</span>
                    `;
                    if (!activeFolder) {
                        crumbs += `<span class="text-white">${escapeHtml(album?.label || albumId)}</span>`;
                    } else {
                        crumbs += `<button type="button" onclick="openPublicAlbum('${albumId}', null, false)" class="min-h-[32px] text-neutral-300 hover:text-brand-400 transition-colors">${escapeHtml(album?.label || albumId)}</button>`;
                        ancestors.forEach((f, idx) => {
                            crumbs += `<span class="text-neutral-600">→</span>`;
                            if (idx === ancestors.length - 1) {
                                crumbs += `<span class="text-white">${escapeHtml(f.name)}</span>`;
                            } else {
                                crumbs += `<button type="button" onclick="openPublicAlbum('${albumId}', '${f.id}', false)" class="min-h-[32px] text-neutral-300 hover:text-brand-400 transition-colors">${escapeHtml(f.name)}</button>`;
                            }
                        });
                    }
                    breadcrumbEl.innerHTML = crumbs;
                }

                childFolders = (siteContent.folders || []).filter(f =>
                    f.categoryId === albumId && (f.parentId || null) === (activePublicFolderId || null)
                );

                currentFilteredPhotos = galleryData.filter(p =>
                    p.category === albumId && (p.folderId || null) === (activePublicFolderId || null)
                );

                if (activeFolder) {
                    if (badgeEl) badgeEl.innerText = activeFolder.subtitle || `${album?.label || ''} • Pasta`;
                    if (titleEl) titleEl.innerText = activeFolder.name;
                    if (descEl) descEl.innerText = activeFolder.desc || "Seleção autoral de fotografias deste ensaio.";
                } else {
                    if (badgeEl) badgeEl.innerText = album?.subtitle || "Coleção Autoral";
                    if (titleEl) titleEl.innerText = album?.label || albumId;
                    if (descEl) descEl.innerText = album?.desc || "Seleção autoral de fotografias desta coleção.";
                }

                const countLabels = [];
                if (childFolders.length > 0) {
                    countLabels.push(`${childFolders.length} ${childFolders.length === 1 ? 'pasta' : 'pastas'}`);
                }
                countLabels.push(`${currentFilteredPhotos.length} ${currentFilteredPhotos.length === 1 ? 'fotografia' : 'fotografias'}`);
                if (countEl) countEl.innerText = countLabels.join(' • ');
            }

            const studioAddBtn = document.getElementById('studio-public-add-photos-btn');
            if (studioAddBtn) {
                const showStudioAdd = isAdminLogged && albumId !== 'all' && albumId !== 'albums';
                studioAddBtn.classList.toggle('hidden', !showStudioAdd);
                studioAddBtn.classList.toggle('inline-flex', showStudioAdd);
            }

            if (subfoldersSection && subfoldersContainer) {
                if (childFolders.length > 0) {
                    subfoldersSection.classList.remove('hidden');
                    if (subfoldersHeading) {
                        subfoldersHeading.innerHTML = activePublicFolderId
                            ? `<i class="fa-regular fa-folder-open text-xs"></i><span>Álbuns & Ensaios nesta Pasta</span>`
                            : `<i class="fa-regular fa-folder-open text-xs"></i><span>Pastas & Ensaios</span>`;
                    }
                    if (subfoldersCountLabel) {
                        subfoldersCountLabel.innerText = `${childFolders.length} ${childFolders.length === 1 ? 'item' : 'itens'}`;
                    }

                    subfoldersContainer.innerHTML = childFolders.map(folder => {
                        const stats = getFolderStats(folder.id);
                        const cover = getFolderCoverSrc(folder.id, folder.name);
                        const badgeInfo = stats.subFoldersCount > 0
                            ? `${stats.subFoldersCount} ${stats.subFoldersCount === 1 ? 'álbum' : 'álbuns'} • ${stats.totalPhotos} fotos`
                            : `${stats.totalPhotos} ${stats.totalPhotos === 1 ? 'fotografia' : 'fotografias'}`;

                        return `
                            <article onclick="openPublicAlbum('${albumId}', '${folder.id}', false)" class="group cursor-pointer bg-dark-100 border border-neutral-800/90 hover:border-brand-500/75 rounded-sm overflow-hidden transition-all duration-500 flex flex-col">
                                <div class="relative aspect-[4/3] overflow-hidden bg-black">
                                    <img src="${cover}" alt="${escapeHtml(folder.name)}"
                                        onerror="this.src='https://placehold.co/900x700/111111/d4af37?text=${encodeURIComponent(folder.name)}'"
                                        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>

                                    <span class="absolute top-3.5 left-3.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-brand-500/40 text-brand-400 text-[10px] font-bold uppercase tracking-[0.18em] rounded-sm inline-flex items-center gap-1.5">
                                        <i class="fa-solid fa-folder text-[10px]"></i>
                                        <span>${stats.subFoldersCount > 0 ? 'Pasta' : 'Ensaio'}</span>
                                    </span>

                                    <span class="absolute top-3.5 right-3.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-neutral-800 text-neutral-200 text-[10px] font-bold uppercase tracking-[0.16em] rounded-sm">
                                        ${escapeHtml(badgeInfo)}
                                    </span>

                                    <div class="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                                        <div class="min-w-0">
                                            <span class="block text-[10px] uppercase tracking-[0.22em] text-brand-400 font-bold mb-0.5 truncate">${escapeHtml(folder.subtitle || 'Coleção')}</span>
                                            <h4 class="font-serif text-xl sm:text-2xl text-white font-light group-hover:text-brand-400 transition-colors truncate">${escapeHtml(folder.name)}</h4>
                                        </div>
                                        <span class="w-9 h-9 rounded-full border border-white/30 group-hover:border-brand-500 group-hover:bg-brand-500 text-white group-hover:text-black flex items-center justify-center transition-all shrink-0">
                                            <i class="fa-solid fa-arrow-right text-xs"></i>
                                        </span>
                                    </div>
                                </div>

                                <div class="px-4 py-3 border-t border-neutral-800/80 flex items-center justify-between gap-3 bg-[#070709]">
                                    <p class="text-xs text-neutral-400 font-light line-clamp-1">${escapeHtml(folder.desc || 'Clique para abrir esta pasta.')}</p>
                                    <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500 shrink-0 group-hover:translate-x-1 transition-transform">
                                        Abrir
                                    </span>
                                </div>
                            </article>
                        `;
                    }).join('');
                } else {
                    subfoldersSection.classList.add('hidden');
                    subfoldersContainer.innerHTML = '';
                }
            }

            if (photosDivider) {
                const showDivider = childFolders.length > 0 && currentFilteredPhotos.length > 0;
                photosDivider.classList.toggle('hidden', !showDivider);
                photosDivider.classList.toggle('flex', showDivider);
            }

            if (grid) {
                if (currentFilteredPhotos.length === 0 && childFolders.length === 0) {
                    grid.innerHTML = `
                        <div class="col-span-full py-16 text-center border border-dashed border-neutral-800 rounded-sm">
                            <p class="font-serif text-xl text-neutral-300">Esta pasta ainda não possui fotografias.</p>
                            <p class="text-xs text-neutral-500 mt-1">Adicione fotos ou subpastas através da Área Administrativa.</p>
                        </div>
                    `;
                } else if (currentFilteredPhotos.length === 0) {
                    grid.innerHTML = '';
                } else {
                    grid.innerHTML = currentFilteredPhotos.map((photo, idx) => {
                        const pathLabel = getPhotoFullLocationPath(photo);
                        return `
                            <figure onclick="openLightbox(${idx})" class="img-wrapper group cursor-pointer bg-dark-100 border border-neutral-900 hover:border-brand-500/60 transition-all duration-500 ${photo.class || ''}">
                                <img src="${photo.src}" alt="${escapeHtml(photo.title)}" loading="lazy"
                                    onerror="this.src='https://placehold.co/800x1000/111111/d4af37?text=${encodeURIComponent(photo.title)}'"
                                    class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                                <figcaption class="gallery-card-caption absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-400 p-4 sm:p-6 flex flex-col justify-end">
                                    <span class="text-brand-400 text-[10px] uppercase tracking-[0.22em] font-bold mb-1 truncate">${escapeHtml(pathLabel)}</span>
                                    <div class="flex items-end justify-between gap-3">
                                        <h4 class="font-serif text-lg sm:text-xl text-white font-light leading-snug">${escapeHtml(photo.title)}</h4>
                                        <span class="w-8 h-8 rounded-full bg-black/75 border border-white/25 text-white flex items-center justify-center shrink-0">
                                            <i class="fa-solid fa-expand text-[10px]"></i>
                                        </span>
                                    </div>
                                </figcaption>
                            </figure>
                        `;
                    }).join('');
                }
            }

            if (scrollToSection) {
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        function backToPublicAlbums() {
            activeFilter = 'albums';
            activePublicFolderId = null;
            renderGalleryFilters();
            renderAlbumsOverview();
        }

        /* ==========================================================================
           4. MOTOR DE ZOOM EM RESOLUÇÃO NATIVA HD
           ========================================================================== */
        function getLightboxBaseDimensions() {
            const viewport = document.getElementById('lb-img-viewport');
            const imgEl = document.getElementById('lb-image');
            if (!viewport || !imgEl) return { baseW: 0, baseH: 0 };

            const viewW = viewport.clientWidth || window.innerWidth;
            const viewH = viewport.clientHeight || Math.round(window.innerHeight * 0.72);
            const natW = imgEl.naturalWidth || imgEl.offsetWidth || viewW;
            const natH = imgEl.naturalHeight || imgEl.offsetHeight || viewH;

            const ratio = Math.min(viewW / natW, viewH / natH);
            return {
                baseW: Math.max(1, Math.round(natW * ratio)),
                baseH: Math.max(1, Math.round(natH * ratio))
            };
        }

        function getDynamicMaxZoom() {
            const imgEl = document.getElementById('lb-image');
            if (!imgEl) return 5;
            const { baseW } = getLightboxBaseDimensions();
            const natW = imgEl.naturalWidth || 0;
            if (natW > 0 && baseW > 0) {
                const nativeRatio = natW / baseW;
                return Math.max(4, Math.min(8, Number((nativeRatio * 1.25).toFixed(2))));
            }
            return 5;
        }

        function openLightbox(index) {
            if (!currentFilteredPhotos || currentFilteredPhotos.length === 0) return;
            currentLightboxIndex = Math.max(0, Math.min(index, currentFilteredPhotos.length - 1));
            isLightboxExpanded = false;
            lbZoomScale = 1;
            lbPanX = 0;
            lbPanY = 0;

            const lb = document.getElementById('lightbox');
            if (!lb) return;

            applyLightboxLayoutState();
            renderLightboxContent();
            applyLightboxTransform(1);

            lb.classList.remove('hidden');
            lb.classList.add('flex');
            requestAnimationFrame(() => lb.classList.remove('opacity-0'));
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            const lb = document.getElementById('lightbox');
            if (!lb) return;
            isLightboxExpanded = false;
            lbZoomScale = 1;
            lbPanX = 0;
            lbPanY = 0;
            applyLightboxTransform(1);
            applyLightboxLayoutState();
            lb.classList.add('opacity-0');
            setTimeout(() => {
                lb.classList.add('hidden');
                lb.classList.remove('flex');
                document.body.style.overflow = '';
            }, 250);
        }

        function toggleLightboxExpand() {
            if (isLightboxExpanded && lbZoomScale > 1.01) {
                resetLightboxZoom();
            }
            isLightboxExpanded = !isLightboxExpanded;
            applyLightboxLayoutState();
            requestAnimationFrame(() => {
                clampLightboxPan();
                applyLightboxTransform(1);
            });
        }

        function clampLightboxPan() {
            const viewport = document.getElementById('lb-img-viewport');
            if (!viewport) return;

            if (lbZoomScale <= 1.005) {
                lbZoomScale = 1;
                lbPanX = 0;
                lbPanY = 0;
                return;
            }

            const viewW = viewport.clientWidth || 0;
            const viewH = viewport.clientHeight || 0;
            const { baseW, baseH } = getLightboxBaseDimensions();

            const scaledW = baseW * lbZoomScale;
            const scaledH = baseH * lbZoomScale;

            const maxPanX = Math.max(0, (scaledW - viewW) / 2);
            const maxPanY = Math.max(0, (scaledH - viewH) / 2);

            lbPanX = Math.max(-maxPanX, Math.min(maxPanX, lbPanX));
            lbPanY = Math.max(-maxPanY, Math.min(maxPanY, lbPanY));
        }

        function setLightboxZoom(newScale, focalClientX = null, focalClientY = null, livePinchRatio = 1) {
            const maxZoom = getDynamicMaxZoom();
            const prevScale = lbZoomScale;
            const clampedScale = Math.max(LB_MIN_ZOOM, Math.min(maxZoom, Number(newScale.toFixed(3))));

            if (clampedScale > 1.01 && !isLightboxExpanded) {
                isLightboxExpanded = true;
                applyLightboxLayoutState();
            }

            const viewport = document.getElementById('lb-img-viewport');
            if (viewport && focalClientX !== null && focalClientY !== null && prevScale > 0) {
                const vRect = viewport.getBoundingClientRect();
                const centerX = vRect.left + vRect.width / 2;
                const centerY = vRect.top + vRect.height / 2;
                const dx = focalClientX - centerX;
                const dy = focalClientY - centerY;

                const ratio = clampedScale / prevScale;
                lbPanX = dx - ratio * (dx - lbPanX);
                lbPanY = dy - ratio * (dy - lbPanY);
            } else if (prevScale > 0) {
                const ratio = clampedScale / prevScale;
                lbPanX *= ratio;
                lbPanY *= ratio;
            }

            lbZoomScale = clampedScale;
            clampLightboxPan();
            applyLightboxTransform(livePinchRatio);
            updateLightboxZoomUI();
        }

        function zoomLightboxBy(delta, focalX = null, focalY = null) {
            setLightboxZoom(lbZoomScale + delta, focalX, focalY, 1);
        }

        function zoomLightboxToNative() {
            const imgEl = document.getElementById('lb-image');
            if (!imgEl) return;
            if (!isLightboxExpanded) {
                isLightboxExpanded = true;
                applyLightboxLayoutState();
            }
            const { baseW } = getLightboxBaseDimensions();
            const natW = imgEl.naturalWidth || 0;
            let nativeRatio = (natW > baseW && baseW > 0) ? (natW / baseW) : 2.25;
            nativeRatio = Math.max(1.6, Math.min(getDynamicMaxZoom(), nativeRatio));
            setLightboxZoom(nativeRatio, null, null, 1);
        }

        function resetLightboxZoom() {
            lbZoomScale = 1;
            lbPanX = 0;
            lbPanY = 0;
            applyLightboxTransform(1);
            updateLightboxZoomUI();
        }

        function applyLightboxTransform(livePinchRatio = 1) {
            const imgEl = document.getElementById('lb-image');
            if (!imgEl) return;

            if (lbZoomScale <= 1.005 && livePinchRatio === 1) {
                imgEl.style.width = '';
                imgEl.style.height = '';
                imgEl.style.maxWidth = '';
                imgEl.style.maxHeight = '';
                imgEl.style.flexShrink = '';
                imgEl.style.transform = 'translate3d(0px, 0px, 0)';
                imgEl.style.cursor = 'zoom-in';
                return;
            }

            const { baseW, baseH } = getLightboxBaseDimensions();
            const committedScale = livePinchRatio !== 1 ? (lbZoomScale / livePinchRatio) : lbZoomScale;
            const targetW = Math.max(1, Math.round(baseW * committedScale));
            const targetH = Math.max(1, Math.round(baseH * committedScale));

            imgEl.style.maxWidth = 'none';
            imgEl.style.maxHeight = 'none';
            imgEl.style.flexShrink = '0';
            imgEl.style.width = `${targetW}px`;
            imgEl.style.height = `${targetH}px`;
            imgEl.style.transform = livePinchRatio !== 1
                ? `translate3d(${lbPanX}px, ${lbPanY}px, 0) scale(${livePinchRatio})`
                : `translate3d(${lbPanX}px, ${lbPanY}px, 0)`;
            imgEl.style.cursor = lbZoomScale > 1.01 ? 'grab' : 'zoom-in';
        }

        function updateLightboxZoomUI() {
            const isZoomed = lbZoomScale > 1.01;
            const maxZoom = getDynamicMaxZoom();
            const pct = Math.round(lbZoomScale * 100);

            const levelBtn = document.getElementById('lb-zoom-level-btn');
            const outBtn = document.getElementById('lb-zoom-out-btn');
            const inBtn = document.getElementById('lb-zoom-in-btn');
            const resetBtn = document.getElementById('lb-reset-zoom-btn');
            const nativeBtn = document.getElementById('lb-native-1to1-btn');
            const prevBtn = document.getElementById('lb-prev-btn');
            const nextBtn = document.getElementById('lb-next-btn');

            if (levelBtn) levelBtn.innerText = `${pct}%`;
            if (outBtn) outBtn.disabled = lbZoomScale <= LB_MIN_ZOOM + 0.01;
            if (inBtn) inBtn.disabled = lbZoomScale >= maxZoom - 0.01;

            if (resetBtn) {
                resetBtn.classList.toggle('hidden', !isZoomed);
                resetBtn.classList.toggle('inline-flex', isZoomed);
            }
            if (nativeBtn) {
                nativeBtn.classList.toggle('hidden', isZoomed);
                nativeBtn.classList.toggle('inline-flex', !isZoomed);
            }

            if (prevBtn) prevBtn.classList.toggle('hidden', isZoomed);
            if (nextBtn) nextBtn.classList.toggle('hidden', isZoomed);
        }

        function updateLightboxResolutionBadge() {
            const imgEl = document.getElementById('lb-image');
            const resText = document.getElementById('lb-resolution-text');
            if (!imgEl || !resText) return;
            if (imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
                resText.innerText = `Original • ${imgEl.naturalWidth} × ${imgEl.naturalHeight} px`;
            } else {
                resText.innerText = `Original HD`;
            }
        }

        function applyLightboxLayoutState() {
            const lb = document.getElementById('lightbox');
            const infoPanel = document.getElementById('lb-info-panel');
            const thumbsEl = document.getElementById('lb-thumbnails');
            const zoomHint = document.getElementById('lb-zoom-hint');
            const expandIcon = document.getElementById('lb-expand-icon');
            const expandLabel = document.getElementById('lb-expand-label');

            if (lb) lb.classList.toggle('lb-expanded', isLightboxExpanded);
            if (infoPanel) infoPanel.classList.toggle('hidden', isLightboxExpanded);
            if (thumbsEl) thumbsEl.classList.toggle('hidden', isLightboxExpanded);
            if (zoomHint) zoomHint.classList.toggle('hidden', isLightboxExpanded);

            if (expandIcon) expandIcon.className = isLightboxExpanded ? 'fa-solid fa-compress text-xs' : 'fa-solid fa-expand text-xs';
            if (expandLabel) expandLabel.innerText = isLightboxExpanded ? 'Com Descrição' : 'Expandir';

            updateLightboxZoomUI();
        }

        function navigateLightbox(step) {
            if (!currentFilteredPhotos || currentFilteredPhotos.length === 0) return;
            currentLightboxIndex = (currentLightboxIndex + step + currentFilteredPhotos.length) % currentFilteredPhotos.length;
            lbZoomScale = 1;
            lbPanX = 0;
            lbPanY = 0;
            applyLightboxTransform(1);
            applyLightboxLayoutState();
            renderLightboxContent();
        }

        function renderLightboxContent() {
            const item = currentFilteredPhotos[currentLightboxIndex];
            if (!item) return;

            const imgEl = document.getElementById('lb-image');
            const counterEl = document.getElementById('lb-counter');
            const catEl = document.getElementById('lb-category');
            const titleEl = document.getElementById('lb-title');
            const storyEl = document.getElementById('lb-story');
            const thumbsEl = document.getElementById('lb-thumbnails');

            if (imgEl) {
                imgEl.onload = () => {
                    updateLightboxResolutionBadge();
                    updateLightboxZoomUI();
                    clampLightboxPan();
                    applyLightboxTransform(1);
                };
                imgEl.src = item.src;
                if (imgEl.complete) {
                    updateLightboxResolutionBadge();
                    updateLightboxZoomUI();
                }
            }
            if (counterEl) counterEl.innerText = `${currentLightboxIndex + 1} / ${currentFilteredPhotos.length}`;
            if (catEl) catEl.innerText = getPhotoFullLocationPath(item);
            if (titleEl) titleEl.innerText = item.title || '';

            if (storyEl) {
                const descriptionText = (item.story || '').trim();
                storyEl.innerText = descriptionText || 'Fotografia autoral em alta resolução.';
            }

            if (thumbsEl) {
                thumbsEl.innerHTML = currentFilteredPhotos.map((p, idx) => `
                    <button type="button" onclick="currentLightboxIndex=${idx}; resetLightboxZoom(); applyLightboxLayoutState(); renderLightboxContent();"
                        class="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-sm overflow-hidden border-2 transition-all ${idx === currentLightboxIndex ? 'border-brand-500 scale-105 opacity-100' : 'border-transparent opacity-45 hover:opacity-80'}">
                        <img src="${p.src}" alt="${escapeHtml(p.title)}" class="w-full h-full object-cover">
                    </button>
                `).join('');
            }
        }

        (function initLightboxInteractions() {
            const viewport = document.getElementById('lb-img-viewport');
            const imgEl = document.getElementById('lb-image');
            if (!viewport || !imgEl) return;

            let isMouseDragging = false;
            let mouseStartX = 0;
            let mouseStartY = 0;
            let mouseOriginPanX = 0;
            let mouseOriginPanY = 0;

            viewport.addEventListener('mousedown', (e) => {
                if (e.button !== 0) return;
                if (lbZoomScale <= 1.01) return;
                e.preventDefault();
                isMouseDragging = true;
                mouseStartX = e.clientX;
                mouseStartY = e.clientY;
                mouseOriginPanX = lbPanX;
                mouseOriginPanY = lbPanY;
                imgEl.style.cursor = 'grabbing';
            });

            window.addEventListener('mousemove', (e) => {
                if (!isMouseDragging) return;
                const dx = e.clientX - mouseStartX;
                const dy = e.clientY - mouseStartY;
                lbPanX = mouseOriginPanX + dx;
                lbPanY = mouseOriginPanY + dy;
                clampLightboxPan();
                applyLightboxTransform(1);
            });

            window.addEventListener('mouseup', () => {
                if (!isMouseDragging) return;
                isMouseDragging = false;
                imgEl.style.cursor = lbZoomScale > 1.01 ? 'grab' : 'zoom-in';
            });

            viewport.addEventListener('dblclick', (e) => {
                e.preventDefault();
                if (lbZoomScale > 1.05) {
                    resetLightboxZoom();
                } else {
                    setLightboxZoom(2.2, e.clientX, e.clientY, 1);
                }
            });

            viewport.addEventListener('wheel', (e) => {
                e.preventDefault();
                const delta = e.deltaY < 0 ? 0.35 : -0.35;
                zoomLightboxBy(delta, e.clientX, e.clientY);
            }, { passive: false });

            let pinchStartDist = 0;
            let pinchStartScale = 1;
            let pinchLastMid = null;
            let wasPinching = false;

            let singleTouchStartX = 0;
            let singleTouchStartY = 0;
            let singleOriginPanX = 0;
            let singleOriginPanY = 0;
            let singleMoved = false;
            let lastTapTime = 0;
            let lastTapX = 0;
            let lastTapY = 0;

            viewport.addEventListener('touchstart', (e) => {
                if (e.touches.length === 2) {
                    wasPinching = true;
                    const t1 = e.touches[0];
                    const t2 = e.touches[1];
                    pinchStartDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
                    pinchStartScale = lbZoomScale;
                    pinchLastMid = {
                        x: (t1.clientX + t2.clientX) / 2,
                        y: (t1.clientY + t2.clientY) / 2
                    };
                } else if (e.touches.length === 1) {
                    const t = e.touches[0];
                    singleTouchStartX = t.clientX;
                    singleTouchStartY = t.clientY;
                    singleOriginPanX = lbPanX;
                    singleOriginPanY = lbPanY;
                    singleMoved = false;
                }
            }, { passive: true });

            viewport.addEventListener('touchmove', (e) => {
                if (e.touches.length === 2 && pinchLastMid) {
                    e.preventDefault();
                    const t1 = e.touches[0];
                    const t2 = e.touches[1];
                    const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
                    const mid = {
                        x: (t1.clientX + t2.clientX) / 2,
                        y: (t1.clientY + t2.clientY) / 2
                    };

                    lbPanX += (mid.x - pinchLastMid.x);
                    lbPanY += (mid.y - pinchLastMid.y);
                    pinchLastMid = mid;

                    const targetScale = Math.max(LB_MIN_ZOOM, Math.min(getDynamicMaxZoom(), pinchStartScale * (dist / pinchStartDist)));
                    const liveRatio = pinchStartScale > 0 ? (targetScale / pinchStartScale) : 1;
                    setLightboxZoom(targetScale, mid.x, mid.y, liveRatio);
                } else if (e.touches.length === 1 && !wasPinching) {
                    const t = e.touches[0];
                    const dx = t.clientX - singleTouchStartX;
                    const dy = t.clientY - singleTouchStartY;
                    if (Math.hypot(dx, dy) > 6) singleMoved = true;

                    if (lbZoomScale > 1.01) {
                        e.preventDefault();
                        lbPanX = singleOriginPanX + dx;
                        lbPanY = singleOriginPanY + dy;
                        clampLightboxPan();
                        applyLightboxTransform(1);
                    }
                }
            }, { passive: false });

            viewport.addEventListener('touchend', (e) => {
                if (e.touches.length < 2) {
                    pinchLastMid = null;
                }

                if (e.touches.length === 0) {
                    if (lbZoomScale <= 1.03) {
                        resetLightboxZoom();
                    } else {
                        clampLightboxPan();
                        applyLightboxTransform(1);
                        updateLightboxZoomUI();
                    }

                    const changed = e.changedTouches[0];
                    if (!wasPinching && changed) {
                        const dx = changed.clientX - singleTouchStartX;
                        const dy = changed.clientY - singleTouchStartY;

                        if (!singleMoved) {
                            const now = Date.now();
                            const distTap = Math.hypot(changed.clientX - lastTapX, changed.clientY - lastTapY);
                            if (now - lastTapTime < 300 && distTap < 32) {
                                if (lbZoomScale > 1.05) {
                                    resetLightboxZoom();
                                } else {
                                    setLightboxZoom(2.2, changed.clientX, changed.clientY, 1);
                                }
                                lastTapTime = 0;
                            } else {
                                lastTapTime = now;
                                lastTapX = changed.clientX;
                                lastTapY = changed.clientY;
                            }
                        } else if (lbZoomScale <= 1.01 && Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                            navigateLightbox(dx < 0 ? 1 : -1);
                        }
                    }

                    wasPinching = false;
                }
            }, { passive: true });
        })();

        /* ==========================================================================
           5. DEPOIMENTOS, ESTILOS VISUAIS E CONTEÚDO DINÂMICO DO SITE
           ========================================================================== */
        function renderTestimonial(idx) {
            const list = siteContent.testimonials || defaultSiteContent.testimonials;
            const container = document.getElementById('testimonial-container');
            const dots = document.getElementById('testimonial-dots');
            if (!container || list.length === 0) return;

            currentTestimonialIndex = ((idx % list.length) + list.length) % list.length;
            const item = list[currentTestimonialIndex];

            container.innerHTML = `
                <blockquote class="font-serif italic text-lg sm:text-2xl md:text-3xl text-neutral-200 font-light leading-relaxed mb-5">
                    "${escapeHtml(item.text)}"
                </blockquote>
                <cite class="not-italic text-brand-500 text-[11px] sm:text-xs uppercase tracking-[0.26em] font-bold">
                    ${escapeHtml(item.author)}
                </cite>
            `;

            if (dots) {
                dots.innerHTML = list.map((_, i) => `
                    <button type="button" onclick="renderTestimonial(${i})" aria-label="Depoimento ${i + 1}" class="p-2 flex items-center justify-center">
                        <span class="block h-1.5 rounded-full transition-all ${i === currentTestimonialIndex ? 'w-8 bg-brand-500' : 'w-2.5 bg-neutral-700 hover:bg-neutral-500'}"></span>
                    </button>
                `).join('');
            }
        }

        function ensureSessionTypesDefaults() {
            if (!Array.isArray(siteContent.sessionTypes) || siteContent.sessionTypes.length === 0) {
                siteContent.sessionTypes = [...defaultSiteContent.sessionTypes];
            }
            if (typeof siteContent.allowCustomSessionType !== 'boolean') {
                siteContent.allowCustomSessionType = true;
            }
            if (!siteContent.customSessionLabel) {
                siteContent.customSessionLabel = "Outro (escrever...)";
            }
            if (!siteContent.customSessionPlaceholder) {
                siteContent.customSessionPlaceholder = "Ex: Formatura, Família...";
            }
            if (!siteContent.customSessionMaxLen || siteContent.customSessionMaxLen < 5) {
                siteContent.customSessionMaxLen = 20;
            }
        }

        function renderSessionTypesSelect() {
            ensureSessionTypesDefaults();
            const selectEl = document.getElementById('tipo-ensaio');
            const customInput = document.getElementById('tipo-ensaio-custom');
            const maxLen = siteContent.customSessionMaxLen || 20;

            if (customInput) {
                customInput.maxLength = maxLen;
                customInput.placeholder = siteContent.customSessionPlaceholder || "Ex: Formatura, Família...";
                updateCustomSessionCounter(customInput);
            }

            if (!selectEl) return;
            const prevVal = selectEl.value;
            let optionsHtml = siteContent.sessionTypes.map(opt =>
                `<option value="${escapeHtml(opt)}" class="bg-neutral-950 text-white">${escapeHtml(opt)}</option>`
            ).join('');

            if (siteContent.allowCustomSessionType) {
                optionsHtml += `<option value="__custom__" class="bg-neutral-950 text-brand-400">${escapeHtml(siteContent.customSessionLabel)}</option>`;
            }

            selectEl.innerHTML = optionsHtml;
            if (prevVal && Array.from(selectEl.options).some(o => o.value === prevVal)) {
                selectEl.value = prevVal;
            }
            handleSessionTypeChange(selectEl.value);
        }

        function handleSessionTypeChange(val) {
            const wrap = document.getElementById('tipo-ensaio-custom-wrap');
            const input = document.getElementById('tipo-ensaio-custom');
            if (!wrap) return;
            const isCustom = val === '__custom__';
            wrap.classList.toggle('hidden', !isCustom);
            if (input) {
                input.required = isCustom;
                if (isCustom) {
                    updateCustomSessionCounter(input);
                    setTimeout(() => input.focus(), 40);
                }
            }
        }

        function updateCustomSessionCounter(inputEl) {
            const counter = document.getElementById('tipo-ensaio-custom-counter');
            const maxLen = siteContent.customSessionMaxLen || 20;
            if (inputEl && inputEl.value.length > maxLen) {
                inputEl.value = inputEl.value.slice(0, maxLen);
            }
            if (counter && inputEl) {
                counter.innerText = `${inputEl.value.length} / ${maxLen}`;
            }
        }

        function getSelectedSessionTypeValue() {
            const selectEl = document.getElementById('tipo-ensaio');
            if (!selectEl) return "Ensaio Fotográfico";
            if (selectEl.value === '__custom__') {
                const customVal = (document.getElementById('tipo-ensaio-custom')?.value || '').trim();
                return customVal || siteContent.customSessionLabel || "Personalizado";
            }
            return selectEl.value;
        }

        function applyDesignToDOM() {
            const root = document.documentElement;
            const accent = siteContent.accentColor || '#d4af37';
            root.style.setProperty('--brand-500', accent);
            root.style.setProperty('--brand-400', accent);
            root.style.setProperty('--brand-600', accent);

            const bgMap = {
                allblack: ['#030303', '#0a0a0a', '#121212'],
                charcoal: ['#111113', '#18181b', '#222226'],
                midnight: ['#050811', '#0a1020', '#111930']
            };
            const tones = bgMap[siteContent.bgTone] || bgMap.allblack;
            root.style.setProperty('--bg-dark', tones[0]);
            root.style.setProperty('--bg-dark-100', tones[1]);
            root.style.setProperty('--bg-dark-200', tones[2]);

            const fontMap = {
                'playfair-inter': ["'Playfair Display'", "'Inter'"],
                'cormorant-jakarta': ["'Cormorant Garamond'", "'Plus Jakarta Sans'"],
                'cinzel-montserrat': ["'Cinzel'", "'Montserrat'"]
            };
            const fonts = fontMap[siteContent.fontPair] || fontMap['playfair-inter'];
            root.style.setProperty('--font-serif', fonts[0]);
            root.style.setProperty('--font-sans', fonts[1]);

            root.style.setProperty('--gallery-gap', `${siteContent.galleryGap ?? 24}px`);
            root.style.setProperty('--card-radius', `${siteContent.cardRadius ?? 2}px`);

            const gridEl = document.getElementById('gallery-container');
            if (gridEl) {
                gridEl.className = `gallery-grid ${siteContent.galleryLayout || 'layout-editorial'}`;
            }

            const overlayEl = document.getElementById('hero-overlay-layer');
            if (overlayEl) {
                overlayEl.style.backgroundColor = `rgba(0, 0, 0, ${(siteContent.heroOverlay ?? 45) / 100})`;
            }

            const heroBox = document.getElementById('hero-content-box');
            const heroCtaWrap = document.getElementById('hero-cta-wrap');
            if (heroBox) {
                if (siteContent.heroAlign === 'center') {
                    heroBox.classList.remove('lg:items-start', 'lg:text-left');
                    heroBox.classList.add('items-center', 'text-center');
                    heroCtaWrap?.classList.remove('lg:justify-start');
                    heroCtaWrap?.classList.add('justify-center');
                } else {
                    heroBox.classList.add('lg:items-start', 'lg:text-left');
                    heroCtaWrap?.classList.add('lg:justify-start');
                }
            }
        }

        function applySiteContentToDOM() {
            livePreviewText('brand-header-name', siteContent.brandName || 'Rickson');
            livePreviewText('brand-header-sub', siteContent.brandSub || 'Fotografia');
            livePreviewText('brand-footer-name', siteContent.brandName || 'Rickson');
            livePreviewText('brand-footer-sub', siteContent.brandSub || 'Fotografia');
            const docTitle = document.getElementById('doc-title');
            if (docTitle) docTitle.innerText = `${siteContent.brandName || 'Rickson'} | ${siteContent.brandSub || 'Fotografia'} — Portfólio Autoral`;

            livePreviewText('hero-eyebrow', siteContent.heroEyebrow);
            livePreviewText('hero-title-1', siteContent.heroTitle1);
            livePreviewHtml('hero-title-2', siteContent.heroTitle2);
            livePreviewText('hero-subtitle', siteContent.heroSubtitle);
            livePreviewText('hero-cta-text', siteContent.heroCtaText);
            livePreviewHtml('gallery-title', siteContent.galleryTitle);
            livePreviewImg('hero-bg-img', siteContent.heroBg);

            livePreviewImg('about-img', siteContent.aboutImg);
            livePreviewHtml('about-title', siteContent.aboutTitle);
            livePreviewText('about-p1', siteContent.aboutP1);
            livePreviewText('about-p2', siteContent.aboutP2);
            livePreviewText('about-p3', siteContent.aboutP3);

            const igEl = document.getElementById('about-ig');
            const pinEl = document.getElementById('about-pin');
            if (igEl) igEl.href = siteContent.aboutIg || '#';
            if (pinEl) pinEl.href = siteContent.aboutPin || '#';

            const cleanWa = String(siteContent.whatsappNumber || '5511999999999').replace(/\D/g, '');
            const waUrl = `https://wa.me/${cleanWa}`;
            const contactWa = document.getElementById('contact-wa-link');
            const floatWa = document.getElementById('floating-wa-btn');
            if (contactWa) contactWa.href = waUrl;
            if (floatWa) {
                floatWa.href = waUrl;
                toggleFloatingWaLive(!!siteContent.floatingWa);
            }

            const emailVal = siteContent.contactEmail || 'contato@ricksonfotografia.com';
            const emailLink = document.getElementById('contact-email-link');
            if (emailLink) emailLink.href = `mailto:${emailVal}`;
            livePreviewText('contact-email-text', emailVal);
            livePreviewText('contact-subtitle', siteContent.contactSubtitle);
            livePreviewText('footer-copy', siteContent.footerCopy);

            toggleSectionLive('sobre', siteContent.showSobre !== false);
            toggleSectionLive('experiencia', siteContent.showServicos !== false);
            toggleSectionLive('testimonial-section', siteContent.showDepoimentos !== false);

            const srvGrid = document.getElementById('services-grid');
            if (srvGrid && Array.isArray(siteContent.services)) {
                srvGrid.innerHTML = siteContent.services.map((srv, idx) => `
                    <div class="bg-dark-100 border border-neutral-800/90 hover:border-brand-500/60 p-6 sm:p-8 rounded-sm flex flex-col justify-between transition-all duration-500 group">
                        <div>
                            <span class="font-serif italic text-3xl text-brand-500/70 group-hover:text-brand-500 transition-colors block mb-5 sm:mb-6">${escapeHtml(srv.num || String(idx + 1).padStart(2, '0'))}</span>
                            <h3 class="font-serif text-xl sm:text-2xl text-white font-light mb-3">${escapeHtml(srv.title)}</h3>
                            <p class="text-neutral-400 text-xs sm:text-sm font-light leading-relaxed">${escapeHtml(srv.desc)}</p>
                        </div>
                        <div class="pt-5 sm:pt-6 mt-5 sm:mt-6 border-t border-neutral-900">
                            <a href="#contato" class="min-h-[36px] inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-300 group-hover:text-brand-500 transition-colors">
                                <span>Solicitar Orçamento</span>
                                <i class="fa-solid fa-arrow-right text-[9px]"></i>
                            </a>
                        </div>
                    </div>
                `).join('');
            }

            renderSessionTypesSelect();
        }

        function livePreviewText(id, val) {
            const el = document.getElementById(id);
            if (el && val !== undefined) el.innerText = val;
        }
        function livePreviewHtml(id, val) {
            const el = document.getElementById(id);
            if (el && val !== undefined) el.innerHTML = val;
        }
        function livePreviewImg(id, val) {
            const el = document.getElementById(id);
            if (el && val) el.src = val;
        }
        function toggleSectionLive(sectionId, visible) {
            const el = document.getElementById(sectionId);
            if (el) el.classList.toggle('hidden', !visible);
        }
        function toggleFloatingWaLive(visible) {
            const el = document.getElementById('floating-wa-btn');
            if (!el) return;
            el.classList.toggle('hidden', !visible);
            el.classList.toggle('flex', visible);
        }

        function applyAccentPreset(hex) {
            siteContent.accentColor = hex;
            const picker = document.getElementById('cfg-accent-color');
            if (picker) picker.value = hex;
            applyDesignToDOM();
        }
        function applyBgTonePreset(tone) {
            siteContent.bgTone = tone;
            document.querySelectorAll('.bg-tone-btn').forEach(btn => {
                const active = btn.getAttribute('data-bgtone') === tone;
                btn.classList.toggle('border-brand-500', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('border-white/10', !active);
                btn.classList.toggle('text-neutral-300', !active);
            });
            applyDesignToDOM();
        }
        function applyFontPreset(pair) {
            siteContent.fontPair = pair;
            document.querySelectorAll('.font-pair-btn').forEach(btn => {
                const active = btn.getAttribute('data-fontpair') === pair;
                btn.classList.toggle('border-brand-500', active);
                btn.classList.toggle('border-white/10', !active);
            });
            applyDesignToDOM();
        }
        function applyGalleryLayout(layoutClass) {
            siteContent.galleryLayout = layoutClass;
            document.querySelectorAll('.glayout-btn').forEach(btn => {
                const active = btn.getAttribute('data-glayout') === layoutClass;
                btn.classList.toggle('border-brand-500', active);
                btn.classList.toggle('border-white/10', !active);
            });
            applyDesignToDOM();
        }
        function updateLiveRange(type, val) {
            const num = Number(val);
            if (type === 'gap') {
                siteContent.galleryGap = num;
                const lbl = document.getElementById('val-gallery-gap');
                if (lbl) lbl.innerText = `${num}px`;
            } else if (type === 'radius') {
                siteContent.cardRadius = num;
                const lbl = document.getElementById('val-card-radius');
                if (lbl) lbl.innerText = `${num}px`;
            } else if (type === 'overlay') {
                siteContent.heroOverlay = num;
                const lbl = document.getElementById('val-hero-overlay');
                if (lbl) lbl.innerText = `${num}%`;
            }
            applyDesignToDOM();
        }
        function applyHeroAlign(align) {
            siteContent.heroAlign = align;
            document.querySelectorAll('.halign-btn').forEach(btn => {
                const active = btn.getAttribute('data-halign') === align;
                btn.classList.toggle('border-brand-500', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('border-white/10', !active);
                btn.classList.toggle('text-neutral-300', !active);
            });
            applyDesignToDOM();
        }
        async function saveDesignSettings() {
            await persistSiteContent();
            showAdminToast("Estilo e aparência salvos!");
        }

        /* ==========================================================================
           6. FORMULÁRIO DE RESERVA (E-MAIL DIRETO + WHATSAPP)
           ========================================================================== */
        async function submitForm(e) {
            e.preventDefault();
            const form = e.target;
            const name = document.getElementById('nome')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const sessionType = getSelectedSessionTypeValue();
            const message = document.getElementById('mensagem')?.value.trim() || '';
            const targetEmail = (siteContent.contactEmail || 'contato@ricksonfotografia.com').trim();

            const btn = document.getElementById('submit-email-btn');
            const btnText = document.getElementById('btn-text');
            const msgBox = document.getElementById('form-msg');

            if (btn) btn.disabled = true;
            if (btnText) btnText.innerText = "Enviando...";

            try {
                const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify({
                        _subject: `Nova Reserva (${sessionType}) — ${name}`,
                        _template: "table",
                        _captcha: "false",
                        Nome: name,
                        Email: email,
                        Tipo_de_Ensaio: sessionType,
                        Mensagem: message
                    })
                });

                if (msgBox) {
                    msgBox.classList.remove('hidden');
                    if (response.ok) {
                        msgBox.innerHTML = `Solicitação de <strong>${escapeHtml(sessionType)}</strong> enviada com sucesso para <strong>${escapeHtml(targetEmail)}</strong>! Em breve entraremos em contato.`;
                        form.reset();
                        renderSessionTypesSelect();
                    } else {
                        msgBox.innerHTML = `Não foi possível enviar automaticamente agora. Clique em <strong>Enviar via WhatsApp</strong> ao lado para falar diretamente.`;
                    }
                }
            } catch (err) {
                if (msgBox) {
                    msgBox.classList.remove('hidden');
                    msgBox.innerHTML = `Solicitação registrada! Caso esteja offline, utilize também o botão <strong>Enviar via WhatsApp</strong> ao lado.`;
                }
            } finally {
                if (btn) btn.disabled = false;
                if (btnText) btnText.innerText = "Enviar por E-mail";
            }
        }

        function sendViaWhatsApp() {
            const name = document.getElementById('nome')?.value.trim() || 'Olá';
            const email = document.getElementById('email')?.value.trim() || '';
            const sessionType = getSelectedSessionTypeValue();
            const message = document.getElementById('mensagem')?.value.trim() || 'Gostaria de saber mais sobre disponibilidade e valores.';
            const cleanWa = String(siteContent.whatsappNumber || '5511999999999').replace(/\D/g, '');

            const text = `Olá Rickson! Meu nome é *${name}*.\n• *Tipo de Ensaio:* ${sessionType}${email ? `\n• *E-mail:* ${email}` : ''}\n• *Ideia / Data:* ${message}`;
            window.open(`https://wa.me/${cleanWa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
        }

        /* ==========================================================================
           7. AUTENTICAÇÃO E CONTROLES DO ESTÚDIO AO VIVO
           ========================================================================== */
        let isAdminLogged = false;
        let toastTimer = null;

        function showAdminToast(msg) {
            const toast = document.getElementById('admin-toast');
            if (!toast) return;
            toast.innerHTML = `<div class="flex items-center gap-2.5"><i class="fa-solid fa-circle-check text-brand-400 text-xs shrink-0"></i><span>${escapeHtml(msg)}</span></div>`;
            toast.classList.remove('hidden');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
        }

        function openAdminModal() {
            if (isAdminLogged) {
                openAdminDashboard();
                return;
            }
            const modal = document.getElementById('admin-login-modal');
            const errBox = document.getElementById('admin-login-error');
            if (errBox) errBox.classList.add('hidden');
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
                setTimeout(() => document.getElementById('admin-user')?.focus(), 60);
            }
        }

        function closeLoginModal() {
            const modal = document.getElementById('admin-login-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function toggleAdminPassVisibility() {
            const input = document.getElementById('admin-pass');
            const eye = document.getElementById('admin-pass-eye');
            if (!input) return;
            const show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            if (eye) eye.className = show ? 'fa-regular fa-eye-slash text-sm' : 'fa-regular fa-eye text-sm';
        }

        function handleAdminLogin(e) {
            e.preventDefault();
            const user = (document.getElementById('admin-user')?.value || '').trim();
            const pass = (document.getElementById('admin-pass')?.value || '').trim();
            const errBox = document.getElementById('admin-login-error');

            if (user === 'RicksonSouza200215' && pass === '15122002') {
                isAdminLogged = true;
                if (errBox) errBox.classList.add('hidden');
                closeLoginModal();
                openAdminDashboard();
                showAdminToast("Bem-vindo ao Estúdio Ao Vivo, Rickson!");
            } else {
                if (errBox) errBox.classList.remove('hidden');
            }
        }

        function openAdminDashboard() {
            const dash = document.getElementById('admin-dashboard-modal');
            const topbar = document.getElementById('studio-topbar');
            const mobBar = document.getElementById('studio-mobile-bar');
            const reopenBtn = document.getElementById('floating-reopen-studio-btn');

            document.body.classList.add('studio-open');
            document.body.classList.remove('studio-collapsed');

            if (dash) {
                dash.classList.remove('hidden');
                dash.classList.add('flex');
            }
            if (topbar) {
                topbar.classList.remove('hidden');
                topbar.classList.add('flex');
            }
            if (mobBar) {
                mobBar.classList.remove('hidden');
                mobBar.classList.add('flex');
            }
            if (reopenBtn) {
                reopenBtn.classList.add('hidden');
                reopenBtn.classList.remove('inline-flex');
            }

            const lockIcon = document.getElementById('footer-lock-icon');
            const adminLbl = document.getElementById('footer-admin-label');
            if (lockIcon) lockIcon.className = "fa-solid fa-sliders text-brand-500 group-hover:text-black text-xs";
            if (adminLbl) adminLbl.innerText = "Abrir Estúdio Ao Vivo";

            const studioAddBtn = document.getElementById('studio-public-add-photos-btn');
            if (studioAddBtn && activeFilter !== 'albums' && activeFilter !== 'all') {
                studioAddBtn.classList.remove('hidden');
                studioAddBtn.classList.add('inline-flex');
            }

            populatePhotoCategorySelect();
            populateAdminForms();
            updateAdminArchiveStats();
            if (activeAdminGalleryId) {
                renderAdminInsideView();
            } else {
                renderAdminGalleriesOverview();
            }
            renderAdminTestimonials();
        }

        function closeAdminDashboard() {
            const dash = document.getElementById('admin-dashboard-modal');
            const topbar = document.getElementById('studio-topbar');
            const mobBar = document.getElementById('studio-mobile-bar');
            const reopenBtn = document.getElementById('floating-reopen-studio-btn');

            document.body.classList.remove('studio-open', 'studio-collapsed', 'vp-tablet', 'vp-mobile');
            if (dash) {
                dash.classList.add('hidden');
                dash.classList.remove('flex');
            }
            if (topbar) {
                topbar.classList.add('hidden');
                topbar.classList.remove('flex');
            }
            if (mobBar) {
                mobBar.classList.add('hidden');
                mobBar.classList.remove('flex');
            }
            if (reopenBtn && isAdminLogged) {
                reopenBtn.classList.remove('hidden');
                reopenBtn.classList.add('inline-flex');
            }
        }

        function logoutAdmin() {
            isAdminLogged = false;
            closeAdminDashboard();
            const reopenBtn = document.getElementById('floating-reopen-studio-btn');
            if (reopenBtn) {
                reopenBtn.classList.add('hidden');
                reopenBtn.classList.remove('inline-flex');
            }
            const studioAddBtn = document.getElementById('studio-public-add-photos-btn');
            if (studioAddBtn) {
                studioAddBtn.classList.add('hidden');
                studioAddBtn.classList.remove('inline-flex');
            }
            const lockIcon = document.getElementById('footer-lock-icon');
            const adminLbl = document.getElementById('footer-admin-label');
            if (lockIcon) lockIcon.className = "fa-solid fa-lock text-brand-500 group-hover:text-black text-xs";
            if (adminLbl) adminLbl.innerText = "Área Administrativa";
            showAdminToast("Sessão encerrada.");
        }

        function toggleStudioCollapse() {
            const dash = document.getElementById('admin-dashboard-modal');
            const collapseText = document.getElementById('studio-collapse-text');
            const collapsed = document.body.classList.toggle('studio-collapsed');
            if (dash) {
                dash.classList.toggle('hidden', collapsed);
                dash.classList.toggle('flex', !collapsed);
            }
            if (collapseText) {
                collapseText.innerText = collapsed ? "Mostrar Painel" : "Painel";
            }
        }

        function setStudioViewport(vp) {
            document.body.classList.remove('vp-tablet', 'vp-mobile');
            if (vp === 'tablet') document.body.classList.add('vp-tablet');
            if (vp === 'mobile') document.body.classList.add('vp-mobile');

            document.querySelectorAll('.vp-btn').forEach(btn => {
                const active = btn.getAttribute('data-vp') === vp;
                btn.classList.toggle('bg-brand-500', active);
                btn.classList.toggle('text-black', active);
                btn.classList.toggle('text-neutral-400', !active);
            });
        }

        function setMobileStudioMode(mode) {
            const dash = document.getElementById('admin-dashboard-modal');
            const editBtn = document.getElementById('mob-studio-edit-btn');
            const viewBtn = document.getElementById('mob-studio-view-btn');
            const isEdit = mode === 'edit';

            if (dash) {
                dash.classList.toggle('hidden', !isEdit);
                dash.classList.toggle('flex', isEdit);
            }
            if (editBtn) {
                editBtn.classList.toggle('bg-brand-500', isEdit);
                editBtn.classList.toggle('text-black', isEdit);
                editBtn.classList.toggle('text-neutral-200', !isEdit);
            }
            if (viewBtn) {
                viewBtn.classList.toggle('bg-brand-500', !isEdit);
                viewBtn.classList.toggle('text-black', !isEdit);
                viewBtn.classList.toggle('text-neutral-200', isEdit);
            }
        }

        function switchAdminTab(tabName) {
            document.querySelectorAll('.admin-tab-panel').forEach(panel => {
                panel.classList.toggle('hidden', panel.id !== `admin-tab-${tabName}`);
            });
            document.querySelectorAll('.admin-tab-btn').forEach(btn => {
                const active = btn.getAttribute('data-tab') === tabName;
                btn.classList.toggle('bg-brand-500/15', active);
                btn.classList.toggle('border-brand-500/40', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('border-transparent', !active);
                btn.classList.toggle('text-neutral-400', !active);
            });
            if (tabName === 'publicar') {
                updateAdminArchiveStats();
            }
        }

        function openStudioSection(tabName, accordionId) {
            if (!isAdminLogged) {
                openAdminModal();
                return;
            }
            openAdminDashboard();
            switchAdminTab(tabName);
            if (accordionId) {
                const acc = document.getElementById(accordionId);
                if (acc) {
                    acc.open = true;
                    acc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        }

        function buildDestinationOptionsHtml(selectedCategory, selectedFolderId) {
            const cats = siteContent.categories || defaultSiteContent.categories;
            const folders = siteContent.folders || [];
            let html = '';

            cats.forEach(cat => {
                const isRootSelected = selectedCategory === cat.id && !selectedFolderId;
                html += `<option value="${cat.id}|" ${isRootSelected ? 'selected' : ''}>📁 ${escapeHtml(cat.label)} (Raiz)</option>`;

                function appendChildFolders(parentId, depth) {
                    const children = folders.filter(f => f.categoryId === cat.id && (f.parentId || null) === parentId);
                    children.forEach(folder => {
                        const prefix = '— '.repeat(depth);
                        const isFolderSelected = selectedCategory === cat.id && selectedFolderId === folder.id;
                        html += `<option value="${cat.id}|${folder.id}" ${isFolderSelected ? 'selected' : ''}>${prefix}📂 ${escapeHtml(folder.name)}</option>`;
                        appendChildFolders(folder.id, depth + 1);
                    });
                }
                appendChildFolders(null, 1);
            });

            return html;
        }

        function parseDestinationValue(val) {
            const parts = String(val || '').split('|');
            return {
                category: parts[0] || (siteContent.categories[0]?.id || 'retratos'),
                folderId: parts[1] ? parts[1] : null
            };
        }

        function populatePhotoCategorySelect() {
            const select = document.getElementById('photo-category');
            if (!select) return;
            const targetCat = (activeAdminGalleryId && activeAdminGalleryId !== 'all')
                ? activeAdminGalleryId
                : (siteContent.categories[0]?.id || 'retratos');
            const targetFolder = (activeAdminGalleryId && activeAdminGalleryId !== 'all')
                ? activeAdminFolderId
                : null;
            select.innerHTML = buildDestinationOptionsHtml(targetCat, targetFolder);
        }

        /* ==========================================================================
           8. GERENCIADOR DE ÁLBUNS E PASTAS EM NÍVEIS NA ÁREA ADMINISTRATIVA
           ========================================================================== */
        let pendingDeleteGalleryId = null;
        let pendingDeleteFolderId = null;

        function handleTopCreateButton() {
            if (!activeAdminGalleryId || activeAdminGalleryId === 'all') {
                toggleNewGalleryForm();
            } else {
                toggleNewFolderForm();
            }
        }

        function toggleNewGalleryForm(forceState) {
            const box = document.getElementById('new-gallery-box');
            const folderBox = document.getElementById('new-folder-box');
            if (folderBox) folderBox.classList.add('hidden');
            if (!box) return;
            const show = typeof forceState === 'boolean' ? forceState : box.classList.contains('hidden');
            box.classList.toggle('hidden', !show);
            if (show) {
                setTimeout(() => document.getElementById('new-gallery-name')?.focus(), 50);
            }
        }

        function toggleNewFolderForm(forceState) {
            const box = document.getElementById('new-folder-box');
            const galBox = document.getElementById('new-gallery-box');
            if (galBox) galBox.classList.add('hidden');
            if (!box) return;
            const show = typeof forceState === 'boolean' ? forceState : box.classList.contains('hidden');
            box.classList.toggle('hidden', !show);
            if (show) {
                const hintEl = document.getElementById('new-folder-parent-hint');
                if (hintEl && activeAdminGalleryId && activeAdminGalleryId !== 'all') {
                    const cat = (siteContent.categories || []).find(c => c.id === activeAdminGalleryId);
                    const ancestors = activeAdminFolderId ? getFolderAncestors(activeAdminFolderId) : [];
                    const path = [cat?.label || activeAdminGalleryId, ...ancestors.map(f => f.name)].join(' › ');
                    hintEl.innerText = `Destino: ${path}`;
                }
                setTimeout(() => document.getElementById('new-folder-name')?.focus(), 50);
            }
        }

        async function createNewGalleryAdmin(e) {
            e.preventDefault();
            const nameInput = document.getElementById('new-gallery-name');
            const subInput = document.getElementById('new-gallery-subtitle');
            const descInput = document.getElementById('new-gallery-desc');
            const label = (nameInput?.value || '').trim();
            if (!label) return;

            const slugBase = label.toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'album';
            const id = `${slugBase}_${Date.now().toString(36)}`;

            const featuredCount = (siteContent.categories || []).filter(c => c.featured === true).length;
            const shouldFeature = featuredCount < MAX_FEATURED_ALBUMS;

            siteContent.categories.push({
                id,
                label,
                subtitle: (subInput?.value || '').trim() || `Coleção • ${label}`,
                desc: (descInput?.value || '').trim() || `Fotografias autorais da coleção ${label}.`,
                coverSrc: "",
                featured: shouldFeature
            });

            if (nameInput) nameInput.value = '';
            if (subInput) subInput.value = '';
            if (descInput) descInput.value = '';
            toggleNewGalleryForm(false);

            await persistSiteContent();
            enterAdminGallery(id, null);
            showAdminToast(shouldFeature
                ? `Álbum "${label}" criado!`
                : `Álbum "${label}" criado como Extra.`);
        }

        async function createNewFolderAdmin(e) {
            e.preventDefault();
            if (!activeAdminGalleryId || activeAdminGalleryId === 'all') return;

            const nameInput = document.getElementById('new-folder-name');
            const subInput = document.getElementById('new-folder-subtitle');
            const descInput = document.getElementById('new-folder-desc');
            const name = (nameInput?.value || '').trim();
            if (!name) return;

            const slugBase = name.toLowerCase()
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pasta';
            const id = `folder_${slugBase}_${Date.now().toString(36)}`;

            ensureFoldersStructure();
            siteContent.folders.push({
                id,
                categoryId: activeAdminGalleryId,
                parentId: activeAdminFolderId || null,
                name,
                subtitle: (subInput?.value || '').trim() || `Pasta • ${name}`,
                desc: (descInput?.value || '').trim() || `Fotografias e sub-álbuns de ${name}.`,
                coverSrc: ""
            });

            if (nameInput) nameInput.value = '';
            if (subInput) subInput.value = '';
            if (descInput) descInput.value = '';
            toggleNewFolderForm(false);

            await persistSiteContent();
            enterAdminGallery(activeAdminGalleryId, id);
            showAdminToast(`Pasta "${name}" criada!`);
        }

        function enterAdminGallery(galleryId, folderId = null) {
            activeAdminGalleryId = galleryId;
            activeAdminFolderId = (galleryId === 'all') ? null : (folderId || null);

            toggleNewGalleryForm(false);
            toggleNewFolderForm(false);

            renderAdminInsideView();

            if (galleryId !== 'all') {
                openPublicAlbum(galleryId, activeAdminFolderId, false);
            }
        }

        function stepBackAdminGallery() {
            if (!activeAdminGalleryId) return;
            if (activeAdminGalleryId === 'all') {
                exitAdminGallery();
                return;
            }
            if (activeAdminFolderId) {
                const currentFolder = getFolderById(activeAdminFolderId);
                const parentFolderId = currentFolder?.parentId || null;
                enterAdminGallery(activeAdminGalleryId, parentFolderId);
            } else {
                exitAdminGallery();
            }
        }

        function exitAdminGallery() {
            activeAdminGalleryId = null;
            activeAdminFolderId = null;
            toggleNewGalleryForm(false);
            toggleNewFolderForm(false);

            const overviewEl = document.getElementById('admin-galleries-overview');
            const insideEl = document.getElementById('admin-inside-gallery-view');
            const backBtn = document.getElementById('admin-back-galleries-btn');
            const titleEl = document.getElementById('admin-gallery-view-title');
            const crumbLabel = document.getElementById('admin-gallery-breadcrumb-label');
            const topCreateLbl = document.getElementById('admin-top-create-label');

            if (overviewEl) overviewEl.classList.remove('hidden');
            if (insideEl) insideEl.classList.add('hidden');
            if (backBtn) {
                backBtn.classList.add('hidden');
                backBtn.classList.remove('inline-flex');
            }
            if (crumbLabel) crumbLabel.innerText = "Curadoria de Portfólio";
            if (titleEl) titleEl.innerText = "Meus Álbuns";
            if (topCreateLbl) topCreateLbl.innerText = "Novo Álbum";

            renderAdminGalleriesOverview();
        }

        function renderAdminInsideView() {
            if (!activeAdminGalleryId) return;

            const overviewEl = document.getElementById('admin-galleries-overview');
            const insideEl = document.getElementById('admin-inside-gallery-view');
            const backBtn = document.getElementById('admin-back-galleries-btn');
            const titleEl = document.getElementById('admin-gallery-view-title');
            const crumbLabel = document.getElementById('admin-gallery-breadcrumb-label');
            const topCreateLbl = document.getElementById('admin-top-create-label');
            const metaBox = document.getElementById('active-gallery-meta-box');
            const subfoldersBlock = document.getElementById('admin-subfolders-block');

            if (overviewEl) overviewEl.classList.add('hidden');
            if (insideEl) insideEl.classList.remove('hidden');
            if (backBtn) {
                backBtn.classList.remove('hidden');
                backBtn.classList.add('inline-flex');
            }

            if (activeAdminGalleryId === 'all') {
                if (crumbLabel) crumbLabel.innerText = "Acervo Geral";
                if (titleEl) titleEl.innerText = "Todas as Fotos";
                if (topCreateLbl) topCreateLbl.innerText = "Novo Álbum";
                if (metaBox) metaBox.classList.add('hidden');
                if (subfoldersBlock) subfoldersBlock.classList.add('hidden');
            } else {
                const cat = (siteContent.categories || []).find(c => c.id === activeAdminGalleryId);
                const ancestors = activeAdminFolderId ? getFolderAncestors(activeAdminFolderId) : [];
                const activeFolder = ancestors.length > 0 ? ancestors[ancestors.length - 1] : null;
                if (!activeFolder) activeAdminFolderId = null;

                if (topCreateLbl) topCreateLbl.innerText = "Nova Pasta";
                if (metaBox) metaBox.classList.remove('hidden');
                if (subfoldersBlock) subfoldersBlock.classList.remove('hidden');

                if (activeFolder) {
                    const trail = [cat?.label || activeAdminGalleryId, ...ancestors.slice(0, -1).map(f => f.name)].join(' › ');
                    if (crumbLabel) crumbLabel.innerText = trail;
                    if (titleEl) titleEl.innerText = activeFolder.name;
                    document.getElementById('active-meta-summary-label').innerText = "Nome e Descrição desta Pasta";
                    document.getElementById('active-gallery-name-input').value = activeFolder.name || '';
                    document.getElementById('active-gallery-sub-input').value = activeFolder.subtitle || '';
                    document.getElementById('active-gallery-desc-input').value = activeFolder.desc || '';
                } else {
                    if (crumbLabel) crumbLabel.innerText = "Álbuns › Categoria";
                    if (titleEl) titleEl.innerText = cat ? cat.label : "Álbum";
                    document.getElementById('active-meta-summary-label').innerText = "Nome e Descrição deste Álbum";
                    if (cat) {
                        document.getElementById('active-gallery-name-input').value = cat.label || '';
                        document.getElementById('active-gallery-sub-input').value = cat.subtitle || '';
                        document.getElementById('active-gallery-desc-input').value = cat.desc || '';
                    }
                }

                renderAdminSubfoldersList();
            }

            populatePhotoCategorySelect();
            renderAdminPhotosList();
        }

        function renderAdminSubfoldersList() {
            const listEl = document.getElementById('admin-subfolders-list');
            const countEl = document.getElementById('admin-subfolders-count');
            if (!listEl || !activeAdminGalleryId || activeAdminGalleryId === 'all') return;

            const children = (siteContent.folders || []).filter(f =>
                f.categoryId === activeAdminGalleryId && (f.parentId || null) === (activeAdminFolderId || null)
            );

            if (countEl) countEl.innerText = children.length;

            if (children.length === 0) {
                listEl.innerHTML = `
                    <div class="p-4 text-center bg-[#09090d] border border-dashed border-white/10 rounded-xl">
                        <p class="text-[11px] text-neutral-400 leading-relaxed">Nenhuma subpasta neste local. Toque em <strong class="text-white">+ Nova Pasta</strong> para criar subníveis (ex: <em>Ensaios</em> → <em>Ensaio Nathan</em>).</p>
                    </div>
                `;
                return;
            }

            listEl.innerHTML = children.map(folder => {
                const stats = getFolderStats(folder.id);
                const cover = getFolderCoverSrc(folder.id, folder.name);
                const infoLine = stats.subFoldersCount > 0
                    ? `${stats.subFoldersCount} ${stats.subFoldersCount === 1 ? 'subpasta' : 'subpastas'} • ${stats.totalPhotos} fotos`
                    : `${stats.totalPhotos} ${stats.totalPhotos === 1 ? 'foto' : 'fotos'}`;

                return `
                    <div onclick="enterAdminGallery('${activeAdminGalleryId}', '${folder.id}')" class="group cursor-pointer bg-[#09090d] hover:bg-[#0d0d13] border border-white/[0.08] hover:border-brand-500/60 p-3 rounded-xl flex items-center justify-between gap-2.5 transition-all">
                        <div class="flex items-center gap-3 min-w-0">
                            <img src="${cover}" alt="${escapeHtml(folder.name)}" onerror="this.src='https://placehold.co/100x100/111/d4af37?text=Pasta'" class="w-12 h-12 object-cover rounded-lg border border-white/10 shrink-0">
                            <div class="min-w-0">
                                <div class="flex items-center gap-1.5">
                                    <i class="fa-solid fa-folder text-brand-400 text-xs shrink-0"></i>
                                    <h6 class="font-serif text-sm sm:text-base text-white group-hover:text-brand-400 truncate transition-colors">${escapeHtml(folder.name)}</h6>
                                </div>
                                <span class="block text-[11px] text-neutral-400 truncate mt-0.5">${escapeHtml(infoLine)}</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" onclick="triggerUploadForFolder('${activeAdminGalleryId}', '${folder.id}', event)" class="min-h-[32px] px-2.5 py-1.5 bg-brand-500 hover:bg-brand-400 text-black text-[11px] font-bold rounded-lg transition-colors" title="Adicionar fotos nesta pasta">
                                + Fotos
                            </button>
                            <button type="button" onclick="deleteFolderAdmin('${folder.id}', event)" class="min-h-[32px] px-2.5 border ${pendingDeleteFolderId === folder.id ? 'border-red-500 bg-red-600 text-white' : 'border-white/10 hover:border-red-500/60 text-neutral-400 hover:text-red-400'} rounded-lg text-[10px] font-bold flex items-center justify-center transition-colors" title="Excluir pasta">
                                ${pendingDeleteFolderId === folder.id ? 'Excluir?' : '<i class="fa-solid fa-trash text-[10px]"></i>'}
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function triggerUploadForFolder(albumId, folderId, event) {
            if (event) event.stopPropagation();
            enterAdminGallery(albumId, folderId);
            setTimeout(() => {
                document.getElementById('multi-photo-file-input')?.click();
            }, 60);
        }

        async function deleteFolderAdmin(folderId, event) {
            if (event) event.stopPropagation();
            if (pendingDeleteFolderId !== folderId) {
                pendingDeleteFolderId = folderId;
                renderAdminSubfoldersList();
                return;
            }
            pendingDeleteFolderId = null;

            const folder = getFolderById(folderId);
            if (!folder) return;
            const fallbackParentId = folder.parentId || null;

            (siteContent.folders || []).forEach(f => {
                if (f.parentId === folderId) {
                    f.parentId = fallbackParentId;
                }
            });
            galleryData.forEach(p => {
                if (p.folderId === folderId) {
                    p.folderId = fallbackParentId;
                }
            });

            siteContent.folders = (siteContent.folders || []).filter(f => f.id !== folderId);
            await persistSiteContent();
            await persistGalleryData();
            showAdminToast("Pasta removida (fotos movidas para o nível anterior).");
        }

        async function saveActiveGalleryMeta(e) {
            e.preventDefault();
            if (!activeAdminGalleryId || activeAdminGalleryId === 'all') return;

            const newLabel = document.getElementById('active-gallery-name-input').value.trim();
            if (!newLabel) return;
            const newSub = document.getElementById('active-gallery-sub-input').value.trim();
            const newDesc = document.getElementById('active-gallery-desc-input').value.trim();

            if (activeAdminFolderId) {
                const folder = getFolderById(activeAdminFolderId);
                if (!folder) return;
                folder.name = newLabel;
                folder.subtitle = newSub;
                folder.desc = newDesc;
                document.getElementById('admin-gallery-view-title').innerText = folder.name;
                await persistSiteContent();
                showAdminToast("Informações da pasta salvas!");
            } else {
                const cat = (siteContent.categories || []).find(c => c.id === activeAdminGalleryId);
                if (!cat) return;
                cat.label = newLabel;
                cat.subtitle = newSub;
                cat.desc = newDesc;

                galleryData.forEach(p => {
                    if (p.category === cat.id) p.categoryLabel = cat.label;
                });

                document.getElementById('admin-gallery-view-title').innerText = cat.label;
                await persistSiteContent();
                await persistGalleryData();
                showAdminToast("Detalhes do álbum salvos!");
            }
        }

        async function toggleAlbumFeaturedAdmin(catId, makeFeatured, event) {
            if (event) event.stopPropagation();
            const cats = siteContent.categories || [];
            const cat = cats.find(c => c.id === catId);
            if (!cat) return;

            if (makeFeatured) {
                const currentMainCount = cats.filter(c => c.featured === true).length;
                if (currentMainCount >= MAX_FEATURED_ALBUMS) {
                    showAdminToast("Limite de 4 álbuns principais atingido! Desmarque um antes.");
                    return;
                }
                cat.featured = true;
            } else {
                cat.featured = false;
            }

            await persistSiteContent();
            showAdminToast(cat.featured
                ? `"${cat.label}" definido como Álbum Principal!`
                : `"${cat.label}" movido para Álbuns Extras.`);
        }

        async function deleteGalleryAdmin(catId, event) {
            if (event) event.stopPropagation();
            if (pendingDeleteGalleryId !== catId) {
                pendingDeleteGalleryId = catId;
                renderAdminGalleriesOverview();
                return;
            }
            pendingDeleteGalleryId = null;

            const cats = siteContent.categories || [];
            if (cats.length <= 1) return;
            const fallbackCat = cats.find(c => c.id !== catId);

            siteContent.categories = cats.filter(c => c.id !== catId);
            siteContent.folders = (siteContent.folders || []).filter(f => f.categoryId !== catId);

            if (fallbackCat) {
                galleryData.forEach(p => {
                    if (p.category === catId) {
                        p.category = fallbackCat.id;
                        p.categoryLabel = fallbackCat.label;
                        p.folderId = null;
                    }
                });
            }

            await persistSiteContent();
            await persistGalleryData();
            showAdminToast("Álbum excluído.");
        }

        function renderAdminGalleriesOverview() {
            const container = document.getElementById('admin-galleries-cards');
            const totalBadge = document.getElementById('admin-total-photos-badge');
            const featuredBadge = document.getElementById('admin-featured-count-badge');
            if (!container) return;

            normalizeAlbumFeaturedState();
            const cats = siteContent.categories || defaultSiteContent.categories;
            const featuredCount = cats.filter(c => c.featured === true).length;

            if (totalBadge) totalBadge.innerText = galleryData.length;
            if (featuredBadge) featuredBadge.innerText = `${featuredCount} / ${MAX_FEATURED_ALBUMS} Principais`;

            container.innerHTML = cats.map(cat => {
                const stats = getCategoryTotalStats(cat.id);
                const coverSrc = getCategoryCoverSrc(cat);
                const isMain = cat.featured === true;
                const infoText = stats.rootFoldersCount > 0
                    ? `${stats.rootFoldersCount} ${stats.rootFoldersCount === 1 ? 'pasta' : 'pastas'} • ${stats.totalPhotos} fotografias`
                    : `${stats.totalPhotos} ${stats.totalPhotos === 1 ? 'fotografia' : 'fotografias'}`;

                return `
                    <div onclick="enterAdminGallery('${cat.id}', null)" class="group cursor-pointer studio-card ${isMain ? 'border-white/[0.11] hover:border-brand-500/70' : 'border-white/[0.06] hover:border-white/25'} p-3.5 rounded-xl space-y-3 transition-all">
                        <div class="flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3 min-w-0">
                                <img src="${coverSrc}" alt="${escapeHtml(cat.label)}" onerror="this.src='https://placehold.co/100x100/111/d4af37?text=Album'" class="w-14 h-14 object-cover rounded-xl border border-white/10 shrink-0">
                                <div class="min-w-0">
                                    <div class="flex items-center gap-2 flex-wrap">
                                        <h5 class="font-serif text-base sm:text-lg text-white group-hover:text-brand-400 transition-colors truncate">${escapeHtml(cat.label)}</h5>
                                        <span class="px-2 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${isMain ? 'bg-brand-500/15 text-brand-400 border border-brand-500/35' : 'bg-white/[0.05] text-neutral-400 border border-white/10'}">
                                            ${isMain ? '★ Principal' : 'Extra'}
                                        </span>
                                    </div>
                                    <span class="block text-xs text-neutral-400 mt-0.5">${escapeHtml(infoText)}</span>
                                </div>
                            </div>

                            ${cats.length > 1 ? `
                                <button type="button" onclick="deleteGalleryAdmin('${cat.id}', event)" class="px-2.5 h-8 border ${pendingDeleteGalleryId === cat.id ? 'border-red-500 bg-red-600 text-white' : 'border-white/10 hover:border-red-500/60 text-neutral-500 hover:text-red-400'} rounded-lg text-[10px] font-bold flex items-center justify-center shrink-0 transition-colors" title="Excluir álbum">
                                    ${pendingDeleteGalleryId === cat.id ? 'Confirmar?' : '<i class="fa-solid fa-trash text-xs"></i>'}
                                </button>
                            ` : ''}
                        </div>

                        <div class="pt-2.5 border-t border-white/[0.07] flex items-center gap-2">
                            <button type="button" onclick="enterAdminGallery('${cat.id}', null)" class="flex-1 min-h-[36px] py-1.5 px-3 bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5">
                                <span>Abrir Pastas</span>
                                <i class="fa-solid fa-arrow-right text-[10px] text-brand-400"></i>
                            </button>
                            <button type="button" onclick="triggerUploadForAlbum('${cat.id}', event)" class="min-h-[36px] py-1.5 px-3 bg-brand-500 hover:bg-brand-400 text-black text-xs font-bold rounded-lg transition-colors flex items-center gap-1" title="Adicionar fotos neste álbum">
                                <i class="fa-solid fa-plus text-[10px]"></i> Fotos
                            </button>
                            <button type="button" onclick="toggleAlbumFeaturedAdmin('${cat.id}', ${!isMain}, event)" class="min-h-[36px] py-1.5 px-2.5 border ${isMain ? 'border-brand-500/50 bg-brand-500/12 text-brand-400' : 'border-white/10 hover:border-brand-500 text-neutral-400 hover:text-brand-400'} rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors" title="${isMain ? 'Tirar dos 4 Álbuns Principais' : 'Colocar nos 4 Álbuns Principais'}">
                                <i class="fa-${isMain ? 'solid' : 'regular'} fa-star text-[10px]"></i>
                                <span>${isMain ? 'Na Capa' : 'Destacar'}</span>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        function triggerUploadForAlbum(albumId, event) {
            if (event) event.stopPropagation();
            enterAdminGallery(albumId, null);
            setTimeout(() => {
                document.getElementById('multi-photo-file-input')?.click();
            }, 60);
        }

        function openCurrentAlbumUpload() {
            if (!isAdminLogged) {
                openAdminModal();
                return;
            }
            openAdminDashboard();
            switchAdminTab('fotos');
            if (activeFilter && activeFilter !== 'albums' && activeFilter !== 'all') {
                enterAdminGallery(activeFilter, activePublicFolderId);
            }
            setTimeout(() => {
                document.getElementById('multi-photo-file-input')?.click();
            }, 80);
        }

        function openAddPhotoByLink() {
            resetPhotoForm();
            const detailsEl = document.getElementById('photo-editor-details');
            if (detailsEl) detailsEl.open = true;
            setTimeout(() => {
                document.getElementById('photo-src')?.focus();
            }, 60);
        }

        /* ==========================================================================
           9. UPLOAD DE FOTOS EM 100% DE QUALIDADE ORIGINAL + DRAG & DROP
           ========================================================================== */
        async function handleMultiPhotoUpload(e) {
            const files = Array.from(e.target.files || []);
            if (files.length === 0) return;

            let targetCat = siteContent.categories[0]?.id || 'retratos';
            let targetFolderId = null;

            if (activeAdminGalleryId && activeAdminGalleryId !== 'all') {
                targetCat = activeAdminGalleryId;
                targetFolderId = activeAdminFolderId || null;
            } else {
                const dest = parseDestinationValue(document.getElementById('photo-category')?.value);
                targetCat = dest.category;
                targetFolderId = dest.folderId;
            }

            showAdminToast(`Carregando ${files.length} foto(s) em resolução original...`);
            let added = 0;

            for (const file of files) {
                if (!file.type.startsWith('image/')) continue;
                try {
                    const original = await readOriginalImageFile(file);
                    const cleanTitle = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
                    const newPhoto = {
                        id: "photo_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7) + "_" + added,
                        order: 0,
                        src: original.dataUrl,
                        title: cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1),
                        category: targetCat,
                        folderId: targetFolderId,
                        categoryLabel: getCategoryLabel(targetCat),
                        class: added % 3 === 0 ? "item-tall" : "",
                        story: ""
                    };
                    galleryData.unshift(newPhoto);
                    added++;
                } catch (err) {
                    console.warn("Erro ao processar foto:", file.name);
                }
            }

            if (added > 0) {
                galleryData.forEach((item, i) => item.order = i);
                await persistGalleryData();
                if (activeAdminGalleryId && activeAdminGalleryId !== 'all') {
                    openPublicAlbum(targetCat, targetFolderId, false);
                }
                showAdminToast(`${added} foto(s) salva(s) em 100% de resolução original!`);
            }
            e.target.value = "";
        }

        const dropzoneEl = document.getElementById('multi-dropzone');
        if (dropzoneEl) {
            dropzoneEl.addEventListener('dragover', (e) => {
                if (draggedPhotoId) return;
                e.preventDefault();
                dropzoneEl.classList.add('border-brand-500', 'bg-neutral-900');
            });
            dropzoneEl.addEventListener('dragleave', () => {
                dropzoneEl.classList.remove('border-brand-500', 'bg-neutral-900');
            });
            dropzoneEl.addEventListener('drop', (e) => {
                if (draggedPhotoId) return;
                e.preventDefault();
                dropzoneEl.classList.remove('border-brand-500', 'bg-neutral-900');
                if (e.dataTransfer?.files?.length) {
                    handleMultiPhotoUpload({ target: { files: e.dataTransfer.files, value: '' } });
                }
            });
        }

        async function handlePhotoFileSelect(e) {
            const file = e.target.files[0];
            if (!file) return;
            try {
                const original = await readOriginalImageFile(file);
                document.getElementById('photo-src').value = original.dataUrl;
                const previewBox = document.getElementById('photo-preview-box');
                const previewImg = document.getElementById('photo-preview-img');
                previewImg.src = original.dataUrl;
                previewBox.classList.remove('hidden');
                if (!document.getElementById('photo-title').value) {
                    document.getElementById('photo-title').value = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]/g, " ");
                }
                showAdminToast("Foto carregada em 100% da resolução original!");
            } catch (err) {
                showAdminToast("Não foi possível ler esta imagem.");
            }
        }

        async function handleConfigImageUpload(e, targetInputId, liveImgId) {
            const file = e.target.files[0];
            if (!file) return;
            try {
                const original = await readOriginalImageFile(file);
                document.getElementById(targetInputId).value = original.dataUrl;
                if (liveImgId) livePreviewImg(liveImgId, original.dataUrl);
                showAdminToast("Imagem em qualidade original aplicada!");
            } catch (err) {
                showAdminToast("Erro ao carregar imagem.");
            }
        }

        function getCategoryLabel(cat) {
            const found = (siteContent.categories || []).find(c => c.id === cat);
            if (found) return found.label;
            const map = { retratos: "Retratos", estudio: "Estúdio", casamentos: "Casamentos", editorial: "Editorial" };
            return map[cat] || cat;
        }

        async function savePhotoForm(e) {
            e.preventDefault();
            const editId = document.getElementById('edit-photo-id').value;
            const src = document.getElementById('photo-src').value.trim();
            const title = document.getElementById('photo-title').value.trim();
            const dest = parseDestinationValue(document.getElementById('photo-category').value);
            const sizeClass = document.getElementById('photo-size').value;
            const story = document.getElementById('photo-story').value.trim();

            if (editId) {
                const idx = galleryData.findIndex(p => p.id === editId);
                if (idx !== -1) {
                    galleryData[idx] = {
                        ...galleryData[idx],
                        src,
                        title,
                        category: dest.category,
                        folderId: dest.folderId,
                        categoryLabel: getCategoryLabel(dest.category),
                        class: sizeClass,
                        story
                    };
                    showAdminToast("Foto e descrição atualizadas!");
                }
            } else {
                const newPhoto = {
                    id: "photo_" + Date.now(),
                    order: 0,
                    src,
                    title,
                    category: dest.category,
                    folderId: dest.folderId,
                    categoryLabel: getCategoryLabel(dest.category),
                    class: sizeClass,
                    story
                };
                galleryData.unshift(newPhoto);
                galleryData.forEach((item, i) => item.order = i);
                showAdminToast("Nova foto adicionada!");
            }

            resetPhotoForm();
            await persistGalleryData();
        }

        function editPhoto(id) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;
            const detailsEl = document.getElementById('photo-editor-details');
            if (detailsEl) detailsEl.open = true;

            populatePhotoCategorySelect();
            document.getElementById('edit-photo-id').value = photo.id;
            document.getElementById('photo-src').value = photo.src;
            document.getElementById('photo-title').value = photo.title;
            document.getElementById('photo-category').value = `${photo.category}|${photo.folderId || ''}`;
            document.getElementById('photo-size').value = photo.class || '';
            document.getElementById('photo-story').value = photo.story || '';

            document.getElementById('photo-preview-img').src = photo.src;
            document.getElementById('photo-preview-box').classList.remove('hidden');

            document.getElementById('photo-form-heading').innerHTML = '<span class="flex items-center gap-2.5"><span class="w-7 h-7 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center"><i class="fa-solid fa-pen text-xs"></i></span><span>Editando Fotografia</span></span><i class="fa-solid fa-chevron-down text-[11px] text-neutral-400"></i>';
            document.getElementById('save-photo-btn').innerText = "Salvar Alterações da Foto";
            document.getElementById('cancel-edit-photo-btn').classList.remove('hidden');
            document.getElementById('admin-photo-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function resetPhotoForm() {
            document.getElementById('admin-photo-form').reset();
            document.getElementById('edit-photo-id').value = "";
            document.getElementById('photo-preview-box').classList.add('hidden');
            document.getElementById('photo-form-heading').innerHTML = '<span class="flex items-center gap-2.5"><span class="w-7 h-7 rounded-lg bg-white/[0.05] text-brand-400 flex items-center justify-center"><i class="fa-solid fa-pen-to-square text-xs"></i></span><span>Editar Detalhes ou Adicionar Link</span></span><i class="fa-solid fa-chevron-down text-[11px] text-neutral-400"></i>';
            document.getElementById('save-photo-btn').innerText = "Salvar Foto";
            document.getElementById('cancel-edit-photo-btn').classList.add('hidden');
            populatePhotoCategorySelect();
        }

        async function quickChangePhotoSize(id, newClass) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;
            photo.class = newClass;
            await persistGalleryData();
            showAdminToast("Proporção na grade atualizada!");
        }

        async function quickMovePhotoDestination(id, destValue) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;
            const dest = parseDestinationValue(destValue);
            photo.category = dest.category;
            photo.folderId = dest.folderId;
            photo.categoryLabel = getCategoryLabel(dest.category);
            await persistGalleryData();
            showAdminToast(`Foto movida para "${getPhotoFullLocationPath(photo)}"!`);
        }

        async function quickUpdatePhotoStory(id, newStory) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;
            photo.story = newStory.trim();
            await persistGalleryData();
            showAdminToast("Descrição da foto salva!");
        }

        async function setPhotoAsContainerCover(id) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;

            if (photo.folderId) {
                const folder = getFolderById(photo.folderId);
                if (folder) {
                    folder.coverSrc = photo.src;
                    await persistSiteContent();
                    showAdminToast(`Foto definida como Capa da Pasta "${folder.name}"!`);
                    return;
                }
            }

            const cat = (siteContent.categories || []).find(c => c.id === photo.category);
            if (!cat) return;
            cat.coverSrc = photo.src;
            await persistSiteContent();
            showAdminToast(`Foto definida como Capa do Álbum "${cat.label}"!`);
        }

        async function setPhotoAsHeroCover(id) {
            const photo = galleryData.find(p => p.id === id);
            if (!photo) return;
            siteContent.heroBg = photo.src;
            await persistSiteContent();
            showAdminToast("Foto definida como Capa Principal do Site!");
        }

        let draggedPhotoId = null;

        function handlePhotoDragStart(e, id) {
            draggedPhotoId = id;
            if (e.dataTransfer) {
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', id);
            }
            const card = e.currentTarget;
            if (card) card.classList.add('opacity-40', 'border-brand-500');
        }

        function handlePhotoDragOver(e) {
            if (!draggedPhotoId) return;
            e.preventDefault();
            if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
            const card = e.currentTarget;
            if (card && card.getAttribute('data-photo-id') !== draggedPhotoId) {
                card.classList.add('border-t-2', 'border-t-brand-500');
            }
        }

        function handlePhotoDragLeave(e) {
            const card = e.currentTarget;
            if (card) card.classList.remove('border-t-2', 'border-t-brand-500');
        }

        async function handlePhotoDrop(e, targetId) {
            if (!draggedPhotoId) return;
            e.preventDefault();
            const card = e.currentTarget;
            if (card) card.classList.remove('border-t-2', 'border-t-brand-500');

            if (draggedPhotoId !== targetId) {
                const fromIndex = galleryData.findIndex(p => p.id === draggedPhotoId);
                const toIndex = galleryData.findIndex(p => p.id === targetId);
                if (fromIndex !== -1 && toIndex !== -1) {
                    const [movedItem] = galleryData.splice(fromIndex, 1);
                    galleryData.splice(toIndex, 0, movedItem);
                    galleryData.forEach((item, i) => item.order = i);
                    await persistGalleryData();
                    showAdminToast("Posição da foto atualizada!");
                }
            }
            draggedPhotoId = null;
        }

        function handlePhotoDragEnd() {
            draggedPhotoId = null;
            document.querySelectorAll('.admin-draggable-photo').forEach(el => {
                el.classList.remove('opacity-40', 'border-brand-500', 'border-t-2', 'border-t-brand-500');
            });
        }

        async function swapPhotoIndices(fromIndex, toIndex) {
            if (fromIndex < 0 || toIndex < 0 || fromIndex >= galleryData.length || toIndex >= galleryData.length || fromIndex === toIndex) return;

            const temp = galleryData[fromIndex];
            galleryData[fromIndex] = galleryData[toIndex];
            galleryData[toIndex] = temp;
            galleryData.forEach((item, i) => item.order = i);

            await persistGalleryData();
            showAdminToast("Ordem atualizada!");
        }

        async function movePhoto(index, direction) {
            await swapPhotoIndices(index, index + direction);
        }

        let pendingDeleteId = null;
        async function deletePhoto(id) {
            if (pendingDeleteId !== id) {
                pendingDeleteId = id;
                renderAdminPhotosList();
                return;
            }
            pendingDeleteId = null;

            galleryData = galleryData.filter(p => p.id !== id);
            galleryData.forEach((item, i) => item.order = i);

            await persistGalleryData();
            showAdminToast("Foto removida da galeria.");
        }

        function renderAdminPhotosList() {
            const listEl = document.getElementById('admin-photos-list');
            const countEl = document.getElementById('admin-photo-count');
            if (!listEl) return;

            const selectedCat = activeAdminGalleryId || 'all';
            const visibleList = selectedCat === 'all'
                ? galleryData.map((p, idx) => ({ p, idx }))
                : galleryData
                    .map((p, idx) => ({ p, idx }))
                    .filter(x => x.p.category === selectedCat && (x.p.folderId || null) === (activeAdminFolderId || null));

            if (countEl) countEl.innerText = visibleList.length;

            if (visibleList.length === 0) {
                listEl.innerHTML = `
                    <div class="p-6 text-center studio-card border-dashed rounded-xl">
                        <p class="text-xs font-medium text-neutral-300">Nenhuma foto diretamente neste nível.</p>
                        <p class="text-[11px] text-neutral-500 mt-1">Envie fotografias acima ou organize em subpastas.</p>
                    </div>
                `;
                return;
            }

            listEl.innerHTML = visibleList.map(({ p: photo, idx }, localPos) => {
                const pathLabel = getPhotoFullLocationPath(photo);
                const coverBtnText = photo.folderId ? 'Capa da Pasta' : 'Capa do Álbum';
                const prevGlobalIdx = localPos > 0 ? visibleList[localPos - 1].idx : -1;
                const nextGlobalIdx = localPos < visibleList.length - 1 ? visibleList[localPos + 1].idx : -1;

                return `
                    <div draggable="true"
                         data-photo-id="${photo.id}"
                         ondragstart="handlePhotoDragStart(event, '${photo.id}')"
                         ondragover="handlePhotoDragOver(event)"
                         ondragleave="handlePhotoDragLeave(event)"
                         ondrop="handlePhotoDrop(event, '${photo.id}')"
                         ondragend="handlePhotoDragEnd(event)"
                         class="admin-draggable-photo studio-card p-3.5 rounded-xl space-y-3 cursor-grab active:cursor-grabbing">

                        <!-- Cabeçalho do Card da Foto -->
                        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
                            <div class="flex items-center gap-2 min-w-0">
                                <span class="text-neutral-500 hover:text-brand-400 px-0.5 shrink-0" title="Arraste para reordenar">
                                    <i class="fa-solid fa-grip-vertical text-xs"></i>
                                </span>
                                <span class="text-[10px] font-mono font-bold text-brand-400 bg-brand-500/12 border border-brand-500/25 px-1.5 py-0.5 rounded shrink-0">#${localPos + 1}</span>
                                <span class="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold truncate">${escapeHtml(pathLabel)}</span>
                            </div>

                            <div class="flex items-center gap-1 shrink-0">
                                <button type="button" onclick="swapPhotoIndices(${idx}, ${prevGlobalIdx})" ${prevGlobalIdx === -1 ? 'disabled' : ''} class="w-7 h-7 bg-[#09090d] border border-white/10 hover:border-brand-500 disabled:opacity-30 text-neutral-300 rounded-lg flex items-center justify-center transition-colors" title="Subir posição">
                                    <i class="fa-solid fa-arrow-up text-[10px]"></i>
                                </button>
                                <button type="button" onclick="swapPhotoIndices(${idx}, ${nextGlobalIdx})" ${nextGlobalIdx === -1 ? 'disabled' : ''} class="w-7 h-7 bg-[#09090d] border border-white/10 hover:border-brand-500 disabled:opacity-30 text-neutral-300 rounded-lg flex items-center justify-center transition-colors" title="Descer posição">
                                    <i class="fa-solid fa-arrow-down text-[10px]"></i>
                                </button>
                                <button type="button" onclick="editPhoto('${photo.id}')" class="w-7 h-7 bg-[#09090d] border border-white/10 hover:border-brand-500 text-brand-400 rounded-lg flex items-center justify-center transition-colors" title="Editar detalhes">
                                    <i class="fa-solid fa-pen text-[10px]"></i>
                                </button>
                                <button type="button" onclick="deletePhoto('${photo.id}')" class="px-2 h-7 bg-[#09090d] border ${pendingDeleteId === photo.id ? 'border-red-500 bg-red-600 text-white' : 'border-white/10 hover:border-red-500/60 text-red-400'} rounded-lg flex items-center justify-center text-[10px] font-bold transition-colors" title="Excluir foto">
                                    ${pendingDeleteId === photo.id ? 'Excluir?' : '<i class="fa-solid fa-trash text-[10px]"></i>'}
                                </button>
                            </div>
                        </div>

                        <!-- Miniatura + Título + Descrição Rápida -->
                        <div class="flex items-start gap-3">
                            <img src="${photo.src}" alt="${escapeHtml(photo.title)}" onerror="this.src='https://placehold.co/100x100/111/d4af37?text=Foto'" class="w-16 h-20 object-cover rounded-lg border border-white/10 shrink-0 pointer-events-none">
                            <div class="flex-1 min-w-0 space-y-1.5">
                                <h5 class="text-white font-serif text-sm sm:text-base truncate leading-snug">${escapeHtml(photo.title)}</h5>
                                <textarea rows="2" onchange="quickUpdatePhotoStory('${photo.id}', this.value)" placeholder="Descrição exibida ao clicar na foto..."
                                    class="studio-input px-2.5 py-1.5 text-xs resize-none">${escapeHtml(photo.story || '')}</textarea>
                            </div>
                        </div>

                        <!-- Controles Estruturados de Grade, Destino e Capas -->
                        <div class="pt-2.5 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-[11px]">
                            <div>
                                <span class="block text-[10px] text-neutral-400 mb-1">Proporção na grade</span>
                                <select onchange="quickChangePhotoSize('${photo.id}', this.value)" class="studio-input px-2 py-1.5 text-[11px]">
                                    <option value="" ${!photo.class ? 'selected' : ''}>Padrão (1x1)</option>
                                    <option value="item-tall" ${photo.class === 'item-tall' ? 'selected' : ''}>Vertical Alto (1x2)</option>
                                    <option value="item-wide" ${photo.class === 'item-wide' ? 'selected' : ''}>Horizontal Largo (2x1)</option>
                                    <option value="item-large" ${photo.class === 'item-large' ? 'selected' : ''}>Destaque Grande (2x2)</option>
                                </select>
                            </div>

                            <div>
                                <span class="block text-[10px] text-neutral-400 mb-1">Pasta de destino</span>
                                <select onchange="quickMovePhotoDestination('${photo.id}', this.value)" class="studio-input px-2 py-1.5 text-[11px]">
                                    ${buildDestinationOptionsHtml(photo.category, photo.folderId)}
                                </select>
                            </div>

                            <button type="button" onclick="setPhotoAsContainerCover('${photo.id}')" class="bg-[#09090d] hover:bg-brand-500 hover:text-black border border-white/10 hover:border-brand-500 text-neutral-200 font-semibold py-2 px-2 rounded-lg transition-all truncate flex items-center justify-center gap-1.5" title="Definir como capa desta pasta ou álbum">
                                <i class="fa-solid fa-book-open text-brand-400 text-[10px]"></i>
                                <span class="truncate">${coverBtnText}</span>
                            </button>

                            <button type="button" onclick="setPhotoAsHeroCover('${photo.id}')" class="bg-[#09090d] hover:bg-brand-500 hover:text-black border border-white/10 hover:border-brand-500 text-neutral-200 font-semibold py-2 px-2 rounded-lg transition-all truncate flex items-center justify-center gap-1.5" title="Definir como capa principal do site">
                                <i class="fa-solid fa-star text-brand-400 text-[10px]"></i>
                                <span class="truncate">Capa do Site</span>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
        }

        /* ==========================================================================
           10. FORMULÁRIOS DE TEXTOS, SERVIÇOS, DEPOIMENTOS, CONTATO E EXPORTAÇÃO
           ========================================================================== */
        function populateAdminForms() {
            document.getElementById('cfg-brand-name').value = siteContent.brandName || '';
            document.getElementById('cfg-brand-sub').value = siteContent.brandSub || '';
            document.getElementById('cfg-hero-eyebrow').value = siteContent.heroEyebrow || '';
            document.getElementById('cfg-hero-title1').value = siteContent.heroTitle1 || '';
            document.getElementById('cfg-hero-title2').value = siteContent.heroTitle2 || '';
            document.getElementById('cfg-hero-subtitle').value = siteContent.heroSubtitle || '';
            document.getElementById('cfg-hero-cta').value = siteContent.heroCtaText || '';
            document.getElementById('cfg-gallery-title').value = siteContent.galleryTitle || '';
            document.getElementById('cfg-hero-bg').value = siteContent.heroBg || '';

            document.getElementById('cfg-about-img').value = siteContent.aboutImg || '';
            document.getElementById('cfg-about-title').value = siteContent.aboutTitle || '';
            document.getElementById('cfg-about-p1').value = siteContent.aboutP1 || '';
            document.getElementById('cfg-about-p2').value = siteContent.aboutP2 || '';
            document.getElementById('cfg-about-p3').value = siteContent.aboutP3 || '';
            document.getElementById('cfg-about-ig').value = siteContent.aboutIg || '';
            document.getElementById('cfg-about-pin').value = siteContent.aboutPin || '';

            document.getElementById('cfg-wa-number').value = siteContent.whatsappNumber || '';
            document.getElementById('cfg-floating-wa').checked = !!siteContent.floatingWa;
            document.getElementById('cfg-contact-email').value = siteContent.contactEmail || '';
            document.getElementById('cfg-contact-subtitle').value = siteContent.contactSubtitle || '';
            document.getElementById('cfg-footer-copy').value = siteContent.footerCopy || '';
            document.getElementById('cfg-show-sobre').checked = siteContent.showSobre !== false;
            document.getElementById('cfg-show-servicos').checked = siteContent.showServicos !== false;
            document.getElementById('cfg-show-depoimentos').checked = siteContent.showDepoimentos !== false;

            ensureSessionTypesDefaults();
            document.getElementById('cfg-allow-custom-session').checked = siteContent.allowCustomSessionType !== false;
            document.getElementById('cfg-custom-session-label').value = siteContent.customSessionLabel || 'Outro (escrever...)';
            document.getElementById('cfg-custom-session-placeholder').value = siteContent.customSessionPlaceholder || 'Ex: Formatura, Família...';
            document.getElementById('cfg-custom-session-max').value = siteContent.customSessionMaxLen || 20;
            renderAdminSessionTypesList();

            document.getElementById('cfg-accent-color').value = siteContent.accentColor || '#d4af37';
            document.getElementById('cfg-gallery-gap').value = siteContent.galleryGap ?? 24;
            document.getElementById('val-gallery-gap').innerText = `${siteContent.galleryGap ?? 24}px`;
            document.getElementById('cfg-card-radius').value = siteContent.cardRadius ?? 2;
            document.getElementById('val-card-radius').innerText = `${siteContent.cardRadius ?? 2}px`;
            document.getElementById('cfg-hero-overlay').value = siteContent.heroOverlay ?? 45;
            document.getElementById('val-hero-overlay').innerText = `${siteContent.heroOverlay ?? 45}%`;

            applyBgTonePreset(siteContent.bgTone || 'allblack');
            applyFontPreset(siteContent.fontPair || 'playfair-inter');
            applyGalleryLayout(siteContent.galleryLayout || 'layout-editorial');
            applyHeroAlign(siteContent.heroAlign || 'left');

            renderAdminServicesInputs();
        }

        function renderAdminServicesInputs() {
            const srvContainer = document.getElementById('admin-services-inputs');
            if (!srvContainer || !Array.isArray(siteContent.services)) return;
            srvContainer.innerHTML = siteContent.services.map((srv, idx) => `
                <div class="p-3 bg-[#121218] border border-white/[0.08] rounded-xl space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-brand-400 font-serif italic text-sm">Serviço ${String(idx + 1).padStart(2, '0')}</span>
                        ${siteContent.services.length > 1 ? `<button type="button" onclick="removeServiceCardAdmin(${idx})" class="w-7 h-7 rounded-lg hover:bg-red-500/15 text-neutral-500 hover:text-red-400 flex items-center justify-center transition-colors" title="Remover serviço"><i class="fa-solid fa-trash text-[10px]"></i></button>` : ''}
                    </div>
                    <input type="text" id="srv-title-${idx}" value="${escapeHtml(srv.title)}" class="studio-input px-3 py-2 text-xs">
                    <textarea id="srv-desc-${idx}" rows="2" class="studio-input px-3 py-2 text-xs resize-none">${escapeHtml(srv.desc)}</textarea>
                </div>
            `).join('');
        }

        function addServiceCardAdmin() {
            siteContent.services.push({
                num: String(siteContent.services.length + 1).padStart(2, '0'),
                title: "Novo Serviço",
                desc: "Descreva este pacote ou estilo de ensaio."
            });
            renderAdminServicesInputs();
            showAdminToast("Card adicionado! Edite e clique em Salvar.");
        }

        function removeServiceCardAdmin(idx) {
            if (siteContent.services.length <= 1) return;
            siteContent.services.splice(idx, 1);
            renderAdminServicesInputs();
        }

        async function saveSiteTexts(e) {
            e.preventDefault();
            siteContent.brandName = document.getElementById('cfg-brand-name').value;
            siteContent.brandSub = document.getElementById('cfg-brand-sub').value;
            siteContent.heroEyebrow = document.getElementById('cfg-hero-eyebrow').value;
            siteContent.heroTitle1 = document.getElementById('cfg-hero-title1').value;
            siteContent.heroTitle2 = document.getElementById('cfg-hero-title2').value;
            siteContent.heroSubtitle = document.getElementById('cfg-hero-subtitle').value;
            siteContent.heroCtaText = document.getElementById('cfg-hero-cta').value;
            siteContent.galleryTitle = document.getElementById('cfg-gallery-title').value;
            siteContent.heroBg = document.getElementById('cfg-hero-bg').value;

            siteContent.aboutImg = document.getElementById('cfg-about-img').value;
            siteContent.aboutTitle = document.getElementById('cfg-about-title').value;
            siteContent.aboutP1 = document.getElementById('cfg-about-p1').value;
            siteContent.aboutP2 = document.getElementById('cfg-about-p2').value;
            siteContent.aboutP3 = document.getElementById('cfg-about-p3').value;
            siteContent.aboutIg = document.getElementById('cfg-about-ig').value;
            siteContent.aboutPin = document.getElementById('cfg-about-pin').value;

            await persistSiteContent();
            showAdminToast("Textos e identidade visual salvos!");
        }

        async function saveServicesConfig(e) {
            e.preventDefault();
            siteContent.services = siteContent.services.map((srv, idx) => ({
                num: String(idx + 1).padStart(2, '0'),
                title: document.getElementById(`srv-title-${idx}`).value,
                desc: document.getElementById(`srv-desc-${idx}`).value
            }));
            await persistSiteContent();
            showAdminToast("Serviços atualizados com sucesso!");
        }

        function renderAdminTestimonials() {
            const list = document.getElementById('admin-testimonials-list');
            if (!list) return;
            list.innerHTML = (siteContent.testimonials || []).map((t, idx) => `
                <div class="flex items-center justify-between gap-3 bg-[#121218] border border-white/[0.08] p-3 rounded-xl">
                    <div class="min-w-0">
                        <p class="text-neutral-200 text-xs italic leading-relaxed">"${escapeHtml(t.text)}"</p>
                        <span class="text-brand-400 text-[10px] uppercase tracking-wider font-bold block mt-1">${escapeHtml(t.author)}</span>
                    </div>
                    <button type="button" onclick="deleteTestimonialAdmin(${idx})" class="w-8 h-8 shrink-0 bg-[#09090d] border border-white/10 hover:border-red-500 text-red-400 rounded-lg flex items-center justify-center transition-colors" title="Excluir depoimento">
                        <i class="fa-solid fa-trash text-[10px]"></i>
                    </button>
                </div>
            `).join('');
        }

        async function addTestimonialAdmin(e) {
            e.preventDefault();
            const text = document.getElementById('new-test-text').value.trim();
            const author = document.getElementById('new-test-author').value.trim();
            if (!text || !author) return;
            siteContent.testimonials.push({ text, author });
            document.getElementById('new-test-text').value = '';
            document.getElementById('new-test-author').value = '';
            await persistSiteContent();
            renderTestimonial(siteContent.testimonials.length - 1);
            renderAdminTestimonials();
            showAdminToast("Depoimento adicionado!");
        }

        async function deleteTestimonialAdmin(idx) {
            siteContent.testimonials.splice(idx, 1);
            await persistSiteContent();
            renderTestimonial(0);
            renderAdminTestimonials();
            showAdminToast("Depoimento removido.");
        }

        async function saveContactConfig(e) {
            e.preventDefault();
            siteContent.whatsappNumber = document.getElementById('cfg-wa-number').value.trim();
            siteContent.floatingWa = document.getElementById('cfg-floating-wa').checked;
            siteContent.contactEmail = document.getElementById('cfg-contact-email').value.trim();
            siteContent.contactSubtitle = document.getElementById('cfg-contact-subtitle').value.trim();
            siteContent.footerCopy = document.getElementById('cfg-footer-copy').value.trim();
            siteContent.showSobre = document.getElementById('cfg-show-sobre').checked;
            siteContent.showServicos = document.getElementById('cfg-show-servicos').checked;
            siteContent.showDepoimentos = document.getElementById('cfg-show-depoimentos').checked;

            siteContent.allowCustomSessionType = document.getElementById('cfg-allow-custom-session').checked;
            siteContent.customSessionLabel = document.getElementById('cfg-custom-session-label').value.trim() || 'Outro (escrever...)';
            siteContent.customSessionPlaceholder = document.getElementById('cfg-custom-session-placeholder').value.trim() || 'Ex: Formatura, Família...';
            const parsedMax = parseInt(document.getElementById('cfg-custom-session-max').value, 10);
            siteContent.customSessionMaxLen = (!isNaN(parsedMax) && parsedMax >= 5 && parsedMax <= 60) ? parsedMax : 20;

            await persistSiteContent();
            renderAdminSessionTypesList();
            showAdminToast("Configurações de contato e opções salvas!");
        }

        function renderAdminSessionTypesList() {
            ensureSessionTypesDefaults();
            const listEl = document.getElementById('admin-session-types-list');
            const settingsBox = document.getElementById('custom-session-settings-box');
            if (settingsBox) {
                settingsBox.classList.toggle('opacity-50', !siteContent.allowCustomSessionType);
            }
            if (!listEl) return;

            listEl.innerHTML = siteContent.sessionTypes.map((opt, idx) => `
                <div class="flex items-center gap-1.5 bg-[#09090d] border border-white/[0.08] p-1.5 rounded-xl">
                    <input type="text" value="${escapeHtml(opt)}"
                        onchange="updateSessionTypeAdmin(${idx}, this.value)"
                        class="flex-1 bg-transparent text-white text-xs px-2.5 py-1.5 outline-none focus:text-brand-400">
                    <button type="button" onclick="moveSessionTypeAdmin(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="w-7 h-7 border border-white/10 hover:border-brand-500 disabled:opacity-30 text-neutral-400 rounded-lg flex items-center justify-center transition-colors" title="Subir">
                        <i class="fa-solid fa-arrow-up text-[9px]"></i>
                    </button>
                    <button type="button" onclick="moveSessionTypeAdmin(${idx}, 1)" ${idx === siteContent.sessionTypes.length - 1 ? 'disabled' : ''} class="w-7 h-7 border border-white/10 hover:border-brand-500 disabled:opacity-30 text-neutral-400 rounded-lg flex items-center justify-center transition-colors" title="Descer">
                        <i class="fa-solid fa-arrow-down text-[9px]"></i>
                    </button>
                    ${siteContent.sessionTypes.length > 1 ? `
                        <button type="button" onclick="removeSessionTypeAdmin(${idx})" class="w-7 h-7 border border-white/10 hover:border-red-500 text-red-400 rounded-lg flex items-center justify-center transition-colors" title="Remover opção">
                            <i class="fa-solid fa-trash text-[9px]"></i>
                        </button>
                    ` : ''}
                </div>
            `).join('');
        }

        async function addSessionTypeAdmin() {
            const input = document.getElementById('new-session-type-input');
            if (!input) return;
            const val = input.value.trim();
            if (!val) return;
            ensureSessionTypesDefaults();
            siteContent.sessionTypes.push(val);
            input.value = '';
            await persistSiteContent();
            renderAdminSessionTypesList();
            showAdminToast(`Opção "${val}" adicionada!`);
        }

        async function updateSessionTypeAdmin(idx, newVal) {
            const clean = newVal.trim();
            if (!clean) {
                renderAdminSessionTypesList();
                return;
            }
            siteContent.sessionTypes[idx] = clean;
            await persistSiteContent();
            showAdminToast("Opção atualizada!");
        }

        async function moveSessionTypeAdmin(idx, dir) {
            const target = idx + dir;
            if (target < 0 || target >= siteContent.sessionTypes.length) return;
            const temp = siteContent.sessionTypes[idx];
            siteContent.sessionTypes[idx] = siteContent.sessionTypes[target];
            siteContent.sessionTypes[target] = temp;
            await persistSiteContent();
            renderAdminSessionTypesList();
        }

        async function removeSessionTypeAdmin(idx) {
            if (siteContent.sessionTypes.length <= 1) return;
            siteContent.sessionTypes.splice(idx, 1);
            await persistSiteContent();
            renderAdminSessionTypesList();
            showAdminToast("Opção removida.");
        }

        function previewSessionTypesLive() {
            siteContent.allowCustomSessionType = document.getElementById('cfg-allow-custom-session').checked;
            siteContent.customSessionLabel = document.getElementById('cfg-custom-session-label').value.trim() || 'Outro (escrever...)';
            siteContent.customSessionPlaceholder = document.getElementById('cfg-custom-session-placeholder').value.trim() || 'Ex: Formatura, Família...';
            const parsedMax = parseInt(document.getElementById('cfg-custom-session-max').value, 10);
            siteContent.customSessionMaxLen = (!isNaN(parsedMax) && parsedMax >= 5 && parsedMax <= 60) ? parsedMax : 20;

            const settingsBox = document.getElementById('custom-session-settings-box');
            if (settingsBox) {
                settingsBox.classList.toggle('opacity-50', !siteContent.allowCustomSessionType);
            }
            renderSessionTypesSelect();
        }

        function exportJsonBackup() {
            const payload = JSON.stringify({ galleryData, siteContent }, null, 2);
            const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "backup-rickson-fotografia.json";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showAdminToast("Backup JSON exportado!");
        }

        async function importJsonBackup(e) {
            const file = e.target.files[0];
            if (!file) return;
            try {
                const text = await file.text();
                const parsed = JSON.parse(text);
                if (parsed.siteContent) siteContent = { ...defaultSiteContent, ...parsed.siteContent };
                if (Array.isArray(parsed.galleryData)) galleryData = parsed.galleryData;
                normalizeAlbumFeaturedState();
                await persistSiteContent();
                await persistGalleryData();
                populateAdminForms();
                updateAdminArchiveStats();
                if (activeAdminGalleryId) {
                    renderAdminInsideView();
                } else {
                    renderAdminGalleriesOverview();
                }
                renderAdminTestimonials();
                showAdminToast("Backup restaurado com sucesso!");
            } catch (err) {
                showAdminToast("Arquivo de backup inválido.");
            }
            e.target.value = "";
        }

        function exportStandaloneHTML() {
            const embeddedEl = document.getElementById('cms-embedded-state');
            if (embeddedEl) {
                embeddedEl.textContent = JSON.stringify({ galleryData, siteContent });
            }
            const dash = document.getElementById('admin-dashboard-modal');
            const topbar = document.getElementById('studio-topbar');
            const mobBar = document.getElementById('studio-mobile-bar');
            const reopenBtn = document.getElementById('floating-reopen-studio-btn');
            const prevBodyClass = document.body.className;

            if (dash) { dash.classList.add('hidden'); dash.classList.remove('flex'); }
            if (topbar) { topbar.classList.add('hidden'); topbar.classList.remove('flex'); }
            if (mobBar) { mobBar.classList.add('hidden'); mobBar.classList.remove('flex'); }
            if (reopenBtn) { reopenBtn.classList.add('hidden'); reopenBtn.classList.remove('inline-flex'); }
            document.body.classList.remove('studio-open', 'studio-collapsed', 'vp-tablet', 'vp-mobile');

            const fullHtml = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;

            document.body.className = prevBodyClass;
            if (dash) { dash.classList.remove('hidden'); dash.classList.add('flex'); }
            if (topbar) { topbar.classList.remove('hidden'); topbar.classList.add('flex'); }
            if (mobBar) { mobBar.classList.remove('hidden'); mobBar.classList.add('flex'); }

            const blob = new Blob([fullHtml], { type: "text/html;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "index.html";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showAdminToast("Arquivo index.html baixado com todas as alterações!");
        }

        /* ==========================================================================
           11. MENU MOBILE, SCROLL, ATALHOS DE TECLADO E INICIALIZAÇÃO
           ========================================================================== */
        let menuOpen = false;
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        function closeMobileMenu() {
            menuOpen = false;
            if (mobileMenu) {
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
            }
            document.getElementById('bar1')?.classList.remove('rotate-45', 'translate-y-[6.5px]');
            document.getElementById('bar2')?.classList.remove('opacity-0');
            document.getElementById('bar3')?.classList.remove('-rotate-45', '-translate-y-[6.5px]');
        }

        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                menuOpen = !menuOpen;
                mobileMenu.classList.toggle('opacity-0', !menuOpen);
                mobileMenu.classList.toggle('pointer-events-none', !menuOpen);
                document.getElementById('bar1')?.classList.toggle('rotate-45', menuOpen);
                document.getElementById('bar1')?.classList.toggle('translate-y-[6.5px]', menuOpen);
                document.getElementById('bar2')?.classList.toggle('opacity-0', menuOpen);
                document.getElementById('bar3')?.classList.toggle('-rotate-45', menuOpen);
                document.getElementById('bar3')?.classList.toggle('-translate-y-[6.5px]', menuOpen);
            });
            document.querySelectorAll('.mobile-link').forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });
        }

        window.addEventListener('scroll', () => {
            const header = document.getElementById('main-header');
            const progress = document.getElementById('reading-progress');
            const scrollY = window.scrollY;

            if (header) {
                if (scrollY > 40) {
                    header.classList.add('bg-black/85', 'backdrop-blur-md', 'border-b', 'border-neutral-900');
                } else {
                    header.classList.remove('bg-black/85', 'backdrop-blur-md', 'border-b', 'border-neutral-900');
                }
            }

            if (progress) {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
                progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
            }
        }, { passive: true });

        document.addEventListener('keydown', (e) => {
            const lb = document.getElementById('lightbox');
            if (lb && !lb.classList.contains('hidden')) {
                if (e.key === 'Escape') {
                    if (lbZoomScale > 1.01) {
                        resetLightboxZoom();
                    } else if (isLightboxExpanded) {
                        toggleLightboxExpand();
                    } else {
                        closeLightbox();
                    }
                }
                if (e.key === '+' || e.key === '=') zoomLightboxBy(0.45);
                if (e.key === '-' || e.key === '_') zoomLightboxBy(-0.45);
                if (e.key === '0') resetLightboxZoom();
                if (e.key === 'ArrowRight' && lbZoomScale <= 1.01) navigateLightbox(1);
                if (e.key === 'ArrowLeft' && lbZoomScale <= 1.01) navigateLightbox(-1);
            }
        });

        window.addEventListener('resize', () => {
            const lb = document.getElementById('lightbox');
            if (lb && !lb.classList.contains('hidden')) {
                clampLightboxPan();
                applyLightboxTransform(1);
            }
        });

        function initScrollReveal() {
            const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale');
            if ('IntersectionObserver' in window) {
                const obs = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-revealed');
                            obs.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.12 });
                targets.forEach(el => obs.observe(el));
            } else {
                targets.forEach(el => el.classList.add('is-revealed'));
            }
        }

        function finishPreloader() {
            const bar = document.getElementById('preloader-progress');
            const preloader = document.getElementById('preloader');
            if (bar) bar.style.width = '100%';
            setTimeout(() => {
                if (preloader) {
                    preloader.classList.add('opacity-0', 'pointer-events-none');
                    setTimeout(() => preloader.classList.add('hidden'), 650);
                }
                document.querySelectorAll('.hero-text-anim').forEach(el => {
                    el.classList.remove('translate-y-full');
                });
            }, 350);
        }

        async function bootstrapPortfolio() {
            await loadStateFromDB();
            applyDesignToDOM();
            applySiteContentToDOM();
            renderGalleryFilters();
            renderAlbumsOverview();
            renderTestimonial(0);
            initScrollReveal();
            finishPreloader();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootstrapPortfolio);
        } else {
            bootstrapPortfolio();
        }
