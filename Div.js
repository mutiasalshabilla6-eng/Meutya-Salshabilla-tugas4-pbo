const form = document.getElementById("FormSaya");
    const hasil = document.getElementById("gatau");

    form.addEventListener("submit", function (dahtau) {
      dahtau.preventDefault(); // Mencegah reload

      const pohon = document.getElementById("meong").value;
      const ranting = document.getElementById("wow").value;
      const bambu = document.getElementById("wew").value;

      hasil.style.display = "block";
      hasil.innerHTML = `
        <h2>📖 CERITA SEHARI 👭✨</h2>
        <p><b>Di sebuah kota kecil 🏙️, hiduplah dua ${bambu} bernama ${pohon} 🌸 dan ${ranting} 😊. 
        Mereka bertemu sejak duduk di bangku sekolah dasar 🎒. Awalnya, ${pohon} yang pendiam 🤫 merasa sulit berbaur, 
        sedangkan ${ranting} adalah gadis ceria 😂 yang mudah bergaul. Namun, justru perbedaan itulah yang membuat mereka dekat 💖. 
        ${ranting} sering menemani ${pohon} saat sendirian 🌈, dan ${pohon} selalu mendengarkan cerita-cerita ${ranting} dengan sabar 🤗. 
        Hari demi hari, kebersamaan mereka semakin erat 🤝. Mereka belajar bersama 📚, saling berbagi rahasia 🔒, 
        bahkan sering menolong satu sama lain 💕. Bagi ${pohon}, ${ranting} adalah ${bambu} yang membuatnya berani tersenyum 😄 
        dan percaya diri ✨, sementara bagi ${ranting}, ${pohon} adalah tempat terbaik untuk bersandar 😌.</p>

        <p>Namun, per${bambu}an tak selalu berjalan mulus 😔. Suatu ketika, mereka sempat ${metsal} 💢 karena sebuah kesalahpahaman kecil 🤷‍♀️. 
        ${pohon} merasa ${ranting} berubah 😟, sementara ${ranting} mengira ${pohon} menjauh 😢. Beberapa hari mereka tidak bicara 😶, 
        dan hati keduanya terasa hampa 💔. Sampai akhirnya, ${ranting} datang dan berkata lirih 🥺, 
        "Kita boleh berbeda pendapat 🤔, tapi aku tidak pernah ingin kehilangan ${bambu} sepertimu 👭.” 
        Mendengar itu, air mata ${pohon} jatuh 😭, dan mereka pun saling berpelukan 🤗💕. 
        Sejak saat itu, mereka ${des} untuk selalu jujur 🗣️ dan saling menjaga perasaan 💞. 
        Bagi mereka, ${bambu} bukan sekadar teman di waktu senang 😂, tetapi juga saudara yang tetap ada saat dunia terasa berat 🌍💖.
        </p>
      `;
    });

    function sayHello() {
      alert("🌟 Terima kasih sudah kasih bintang 5! 🌟");
    }