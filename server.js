const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// 🌳 BASIS DATA PERMANEN (Data dikunci di sini agar tidak hilang saat restart)
let lokasiData = [
    { 
        id: 1, 
        nama: "Goa Sriti", 
        lat: -7.703341024051961, // Koordinat Kulon Progo yang benar (pake minus)
        lng: 110.20310173595327, 
        info: "Goa alami di Perbukitan Menoreh yang masih sepi, memiliki lorong sempit dengan stalaktit-stalagmit, dan cocok untuk wisata petualangan sederhana." 
    },
    {   
        id: 2, 
        nama: "Gunung Ijo", 
        lat: -7.803468706134572,
        lng: 110.08160067374108, 
        info: "Perbukitan di kawasan Menoreh yang menawarkan panorama alam hijau dengan pemandangan luas, cocok untuk menikmati sunrise dan suasana tenang."
    },
    {   
        id: 3, 
        nama: "Kalibiru", 
        lat: -7.806515657120036,
        lng: 110.12861832061233, 
        info: "Wisata alam di Perbukitan Menoreh yang terkenal dengan gardu pandang dan spot foto dengan latar pemandangan Waduk Sermo dari ketinggian."
    },
    {   
        id: 4, 
        nama: "Sungai Mudal", 
        lat: -7.762659631135167,
        lng: 110.11606301506175, 
        info: "Wisata alam berupa pemandian dan aliran sungai jernih berwarna biru kehijauan di kawasan perbukitan yang cocok untuk bermain air dan bersantai."
    },
    {   
        id: 5, 
        nama: "Puncak Suroloyo", 
        lat: -7.646206582322089,
        lng: 110.18119660859638, 
        info: "Puncak tertinggi di Perbukitan Menoreh yang menawarkan panorama luas hingga Candi Borobudur saat cuaca cerah."
    },
    {   
        id: 6, 
        nama: "Gunung Lanang", 
        lat: -7.890898295909935,
        lng: 110.04501888250866, 
        info: "Perbukitan di kawasan Menoreh yang menawarkan jalur trekking ringan dengan pemandangan alam hijau dan suasana yang tenang."
    },
    {   
        id: 7, 
        nama: "Pantai Bugel", 
        lat: -7.9493530083416415,
        lng: 110.15321755009482, 
        info: "Pantai yang relatif masih sepi dan alami dengan hamparan pohon cemara udang yang rimbun di sepanjang pesisir, memberikan suasana yang sangat teduh dan tenang."
    },
    {   
        id: 8, 
        nama: "Bukit Isis", 
        lat: -7.644799755916288,
        lng: 110.14339593410217, 
        info: "Spot wisata di kawasan Nglinggo yang menawarkan pemandangan perbukitan Menoreh dan kebun teh dengan suasana sejuk, cocok untuk menikmati sunrise dan berfoto."
    },
    {   
        id: 9, 
        nama: "Kebun Teh Nglinggo", 
        lat: -7.645717856418563,
        lng: 110.14370648013059, 
        info: "Kawasan agrowisata di Perbukitan Menoreh yang menyuguhkan hamparan kebun teh hijau luas dengan udara sejuk, cocok untuk berjalan santai dan menikmati panorama alam."
    },
    {   
        id: 10, 
        nama: "Goa Kiskendo", 
        lat: -7.746923681246962,
        lng: 110.13143976478983, 
        info: "Goa alam bersejarah di Perbukitan Menoreh yang memiliki stalaktit-stalagmit serta relief cerita Ramayana di area sekitarnya."
    },
    {   
        id: 11, 
        nama: "Air Terjun Grojogan Sewu Jatimulyo", 
        lat: -7.751685991642687,
        lng: 110.13569474759707, 
        info: "Air terjun yang menawarkan suasana yang sangat tenang dengan aliran air yang jernih melewati bebatuan alami serta rimbunnya pepohonan yang membuat udara di sekitarnya terasa sangat sejuk."
    },
    {   
        id: 12, 
        nama: "Pantai Trisik", 
        lat: -7.966551201537236,
        lng: 110.182620811865, 
        info: "Pantai yang dikenal sebagai kawasan konservasi penyu yang menawarkan suasana pantai pesisir yang tenang dengan aktivitas nelayan lokal dan hamparan pasir hitam yang luas."
    },
    {   
        id: 13, 
        nama: "Pantai Congot", 
        lat: -7.8986028182453865,
        lng: 110.03436484501576, 
        info: "Pantai yang berada di dekat muara Sungai Bogowonto, pantai ini menjadi tempat favorit bagi para penggemar memancing dan mereka yang ingin menikmati pemandangan matahari terbenam."
    },
    {   
        id: 14, 
        nama: "Goa Kebon", 
        lat: -7.646206582322089,
        lng: 110.18669185129959, 
        info: "Sebuah goa yang terletak pada aliran air terjun yang mengalir tepat di mulut gua, menciptakan tirai air abadi yang menyiram formasi batuan kapur di bawahnya."
    },
    {   
        id: 15, 
        nama: "Air Terjun Sidoharjo", 
        lat: -7.66963354103093,
        lng: 110.20197589362398, 
        info: "Air terjun tertinggi di Kulon Progo dengan ketinggian sekitar 75 meter yang terletak tersembunyi di tengah hutan, memberikan kesan petualangan yang sangat privat."
    },
    {   
        id: 16, 
        nama: "Pantai Glagah", 
        lat: -7.911270623992209,
        lng: 110.06454790969867, 
        info: "Pantai yang terkenal dengan ribuan pemecah ombak atau tetrapod yang menciptakan deburan ombak raksasa yang dramatis serta memiliki laguna luas yang bisa dikelilingi dengan perahu."
    },
    {   
        id: 17, 
        nama: "Mangrove Jembatan Api-api", 
        lat: -7.893541324398868,
        lng: 110.02598777976067, 
        info: "Kawasan konservasi yang ditata rapi dengan jembatan bambu di atas air, sangat cocok untuk berjalan santai di sore hari sambil belajar mengenai ekosistem pesisir."
    },
    {   
        id: 18, 
        nama: "Kedung Pedut", 
        lat: -7.769774885505999,
        lng: 110.12109215129733, 
        info: "Kolam alami yang memiliki gradasi warna air unik antara biru dan putih, dilengkapi dengan berbagai fasilitas jembatan bambu dan spot lompatan yang seru."
    },
    {   
        id: 19, 
        nama: "Puncak Widosari", 
        lat: -7.658099829476419,
        lng: 110.14869447643098, 
        info: "Menampilkan ikon bongkahan batu raksasa yang berdiri tegak di puncak bukit, memberikan panorama 360 derajat ke arah lembah dan perkebunan teh di sekitarnya."
    },
    {   
        id: 20, 
        nama: "Air Terjun Kembang Soka", 
        lat: -7.766207176284866,
        lng: 110.11759905092497, 
        info: "Air terjun yang memiliki banyak kolam bertingkat dengan air yang jernih dan segar, dikelilingi oleh jembatan kayu yang tertata indah sehingga sangat cocok untuk wisata keluarga."
    },
    {   
        id: 21, 
        nama: "Waduk Sermo", 
        lat: -7.8230969704996465,
        lng: 110.12430252246266, 
        info: "Waduk terbesar di Kulon Progo yang menawarkan pemandangan perairan luas dikelilingi perbukitan Menoreh, cocok untuk rekreasi, memancing, dan menikmati suasana alam."
    },
    {   
        id: 22, 
        nama: "Bendungan Ancol", 
        lat: -7.665043059322013,
        lng: 110.266215449075, 
        info: "Bangunan irigasi bersejarah peninggalan era kolonial yang kini menjadi destinasi wisata populer karena menawarkan panorama aliran sungai yang tenang serta taman terbuka hijau yang sejuk dan sangat cocok untuk bersantai di sore hari."
    },
    {   
        id: 23, 
        nama: "Hutan Mangrove Wana Tirta", 
        lat: -7.893218345600516,
        lng: 110.01977202580986, 
        info: "Kawasan wisata mangrove ini menawarkan jalur tracking kayu di tengah hutan bakau dengan suasana sejuk dan pemandangan muara yang cocok untuk wisata edukasi maupun fotografi alam."
    },
    {   
        id: 24, 
        nama: "Pantai Pasir Mendit", 
        lat: -7.894252235933443,
        lng: 110.01949138168858, 
        info: "Pantai yang memiliki suasana yang masih alami dengan hamparan pasir gelap dan ombak khas selatan yang cocok untuk menikmati sunset dan bersantai."
    },
    {   
        id: 25, 
        nama: "Wisata Mangrove Pasir Mendit Jangkaran", 
        lat: -7.892945093024147,
        lng: 110.01839704042371, 
        info: "Destinasi wisata mangrove ini menyajikan pemandangan hutan bakau yang asri dengan jalur tracking dan spot foto menarik di kawasan pesisir Jangkaran."
    },
    {   
        id: 26, 
        nama: "Pasir Kadilangu Beach", 
        lat: -7.894336994693351,
        lng: 110.02871505136457, 
        info: "Pantai yang terkenal dengan area mangrove dan spot foto estetik yang berpadu dengan panorama pantai selatan serta suasana alam yang tenang."
    },
    {   
        id: 27, 
        nama: "Laguna Barat Pantai Glagah", 
        lat: -7.9128725781307985,
        lng: 110.07334208348325, 
        info: "Laguna yang menawarkan perairan yang lebih tenang untuk bermain kano, menikmati angin pantai, dan melihat pemandangan laut selatan."
    },
    {   
        id: 28, 
        nama: "Pantai Karangwuni", 
        lat: -7.919906682665301,
        lng: 110.08436836670853, 
        info: "Pantai Karangwuni memiliki suasana alami dengan garis pantai yang cukup luas serta cocok untuk menikmati pemandangan laut dan aktivitas santai di tepi pantai."
    },
    {   
        id: 29, 
        nama: "Pantai Imorenggo", 
        lat: -7.965023398424309,
        lng: 110.18256735974059, 
        info: "Pantai yang menawarkan panorama pantai selatan yang masih sepi dan alami sehingga cocok untuk menikmati suasana tenang serta pemandangan matahari terbenam."
    },
    {   
        id: 30, 
        nama: "Laguna Pantai Trisik", 
        lat: -7.974554465312839,
        lng: 110.19389701088882, 
        info: "Laguna yang memiliki pemandangan perairan yang tenang dan menjadi habitat berbagai jenis burung sehingga menarik untuk wisata alam dan pengamatan satwa."
    },
    {   
        id: 31, 
        nama: "Wisata Alam Puntuk Gondang", 
        lat: -7.779723710905126,
        lng: 110.11996358205079, 
        info: "Destinasi yang menawarkan panorama alam dari ketinggian dengan udara sejuk serta pemandangan perbukitan dan area persawahan yang indah."
    },
];

// Data Akun Admin
const ADMIN_USER = { username: "admin", password: "056" };

// API: Mengambil semua data spasial
app.get('/api/lokasi', (req, res) => {
    res.json(lokasiData);
});

// API: Login Admin
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
        res.json({ success: true, message: "Login Berhasil!" });
    } else {
        res.status(401).json({ success: false, message: "Username atau password salah!" });
    }
});

// API: Tambah Lokasi Baru (Fitur admin tetap bisa dipakai secara dinamis)
app.post('/api/lokasi', (req, res) => {
    const { nama, lat, lng, info } = req.body;
    if (!nama || !lat || !lng) {
        return res.status(400).json({ success: false, message: "Data tidak lengkap" });
    }
    const newId = lokasiData.length + 1;
    lokasiData.push({ id: newId, nama, lat: parseFloat(lat), lng: parseFloat(lng), info });
    res.json({ success: true, message: "Lokasi berhasil ditambahkan!" });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});