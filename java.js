const kulcsszavak = ["for", "while", "if", "def"]; // ellenőrzendő kulcsszavak

function ellenoriz() {
    const mintaFajl = document.getElementById("mintaFajl").files[0];
    const diakFajl = document.getElementById("diakFajl").files[0];
    const eredmenyMezo = document.getElementById("eredmeny");

    if (!mintaFajl || !diakFajl) {
        eredmenyMezo.textContent = "Mindkét fájlt ki kell választani!";
        return;
    }

    const olvasasMinta = new FileReader();
    const olvasasDiak = new FileReader();

    olvasasMinta.onload = function(e1) {
        olvasasDiak.onload = function(e2) {
            const mintaSorok = e1.target.result.split("\n");
            const diakSorok = e2.target.result.split("\n");

            let eredmeny = "";

            // Soronkénti összehasonlítás
            const maxHossz = Math.max(mintaSorok.length, diakSorok.length);
            for (let i = 0; i < maxHossz; i++) {
                const mintaSor = mintaSorok[i] || "";
                const diakSor = diakSorok[i] || "";

                if (mintaSor.trim() !== diakSor.trim()) {
                    eredmeny += `❌ Hiba a(z) ${i + 1}. sorban\n`;
                    eredmeny += `   Elvárt: ${mintaSor}\n`;
                    eredmeny += `   Kapott: ${diakSor}\n\n`;
                }
            }

            if (eredmeny === "") {
                eredmeny += "✔ Soronként minden egyezik!\n\n";
            }

            // Kulcsszavak ellenőrzése
            kulcsszavak.forEach(kw => {
                if (!diakSorok.join(" ").includes(kw)) {
                    eredmeny += `⚠ Hiányzik a kulcsszó: "${kw}"\n`;
                }
            });

            eredmenyMezo.textContent = eredmeny;
        };

        olvasasDiak.readAsText(diakFajl);
    };

    olvasasMinta.readAsText(mintaFajl);
}