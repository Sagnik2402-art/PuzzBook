
(function () {
    let uploadedCoverImage = "";

    function addCoverStyles() {
        if (document.getElementById("coverStyles")) return;

        const style = document.createElement("style");
        style.id = "coverStyles";

        style.textContent = `
            .cover-panel {
                background: #fff;
                border: 1px solid #e1e5eb;
                border-radius: 10px;
                padding: 18px;
                margin: 18px 0;
                font-family: Arial, sans-serif;
            }

            .cover-panel h2 {
                margin: 0 0 8px;
                color: #26364d;
                font-size: 19px;
            }

            .cover-panel p {
                color: #737d8b;
                font-size: 13px;
                margin: 0 0 14px;
            }

            .cover-option {
                display: flex;
                align-items: center;
                gap: 9px;
                margin: 12px 0;
                font-size: 14px;
                color: #34445d;
            }

            .cover-option input {
                width: auto;
            }

            .cover-upload {
                display: none;
                margin-top: 14px;
            }

            .cover-upload input {
                width: 100%;
            }

            #coverImagePreview {
                display: none;
                max-width: 160px;
                max-height: 120px;
                object-fit: contain;
                margin-top: 12px;
                border-radius: 6px;
                border: 1px solid #ddd;
            }

            .cover-status {
                font-size: 12px;
                color: #737d8b;
                margin-top: 8px;
            }

            .pdf-cover {
                width: 794px;
                height: 1123px;
                box-sizing: border-box;
                position: relative;
                overflow: hidden;
                background: #f5f6f8;
                font-family: Arial, sans-serif;
                flex-shrink: 0;
            }

            .pdf-cover-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
                position: absolute;
                inset: 0;
            }

            .pdf-cover-overlay {
                position: absolute;
                inset: 0;
                background: linear-gradient(
                    to bottom,
                    rgba(10, 18, 32, 0.12),
                    rgba(10, 18, 32, 0.82)
                );
            }

            .pdf-cover-content {
                position: absolute;
                left: 75px;
                right: 75px;
                bottom: 135px;
                color: white;
                z-index: 2;
            }

            .pdf-cover-kicker {
                font-size: 15px;
                letter-spacing: 5px;
                font-weight: bold;
                margin-bottom: 22px;
                text-transform: uppercase;
            }

            .pdf-cover-title {
                font-size: 58px;
                line-height: 1.12;
                font-weight: bold;
                overflow-wrap: anywhere;
            }

            .pdf-cover-line {
                width: 85px;
                height: 5px;
                background: #d6ad62;
                margin: 30px 0;
            }

            .pdf-cover-footer {
                font-size: 13px;
                letter-spacing: 3px;
                opacity: 0.85;
            }

            .pdf-cover-plain {
                background: #f5f6f8;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .pdf-cover-plain .plain-frame {
                position: absolute;
                inset: 48px;
                border: 2px solid #c4a66b;
            }

            .pdf-cover-plain .plain-content {
                position: relative;
                z-index: 1;
                text-align: center;
                padding: 70px;
                color: #26364d;
                width: 100%;
                box-sizing: border-box;
            }

            .pdf-cover-plain .plain-kicker {
                font-size: 16px;
                letter-spacing: 7px;
                color: #a17c3e;
                font-weight: bold;
                margin-bottom: 65px;
            }

            .pdf-cover-plain .plain-title {
                font-size: 62px;
                line-height: 1.15;
                font-weight: bold;
                overflow-wrap: anywhere;
            }

            .pdf-cover-plain .plain-line {
                width: 100px;
                height: 4px;
                background: #c4a66b;
                margin: 45px auto;
            }

            .pdf-cover-plain .plain-footer {
                font-size: 13px;
                letter-spacing: 4px;
                color: #7b8491;
            }
        `;

        document.head.appendChild(style);
    }

    function createCoverControls() {
        if (document.getElementById("coverPanel")) return;

        const panel = document.createElement("section");
        panel.className = "cover-panel";
        panel.id = "coverPanel";

        panel.innerHTML = `
            <h2>PDF Cover</h2>
            <p>Choose how the first page of your tactics book should look.</p>

            <label class="cover-option">
                <input type="radio" name="coverMode"
                       value="title" checked>
                Use the book title as the cover
            </label>

            <label class="cover-option">
                <input type="radio" name="coverMode"
                       value="image">
                Upload an image for the cover
            </label>

            <div class="cover-upload" id="coverUploadArea">
                <input type="file" id="coverImageInput"
                       accept="image/*">
                <img id="coverImagePreview" alt="Cover preview">
                <div class="cover-status" id="coverImageStatus">
                    No image selected.
                </div>
            </div>

            <label class="cover-option">
                <input type="checkbox" id="includeCover" checked>
                Include cover in PDF
            </label>
        `;

        const previewArea = document.getElementById("previewArea");

        if (previewArea && previewArea.parentNode) {
            previewArea.parentNode.insertBefore(panel, previewArea);
        } else {
            document.body.appendChild(panel);
        }

        const radios = panel.querySelectorAll(
            'input[name="coverMode"]'
        );

        radios.forEach(radio => {
            radio.addEventListener("change", () => {
                document.getElementById("coverUploadArea").style.display =
                    radio.value === "image" && radio.checked
                        ? "block"
                        : "none";
            });
        });

        document.getElementById("coverImageInput")
            .addEventListener("change", handleImageUpload);
    }

    function handleImageUpload(event) {
        const file = event.target.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            uploadedCoverImage = e.target.result;

            const preview = document.getElementById(
                "coverImagePreview"
            );

            preview.src = uploadedCoverImage;
            preview.style.display = "block";

            document.getElementById("coverImageStatus")
                .textContent = file.name;
        };

        reader.onerror = function () {
            alert("Could not read the selected image.");
        };

        reader.readAsDataURL(file);
    }

    // Called by exportPDF() in the main application.
    window.createCoverPage = async function (title) {
        const include = document.getElementById("includeCover");

        if (include && !include.checked) {
            return null;
        }

        const selectedMode = document.querySelector(
            'input[name="coverMode"]:checked'
        );

        const mode = selectedMode ? selectedMode.value : "title";
        const safeTitle = String(title || "Chess Tactics")
            .trim() || "Chess Tactics";

        const page = document.createElement("div");
        page.className = "pdf-cover";

        if (mode === "image" && uploadedCoverImage) {
            const img = document.createElement("img");
            img.className = "pdf-cover-image";
            img.src = uploadedCoverImage;

            page.appendChild(img);

            // Wait until the uploaded image is decoded.
            if (img.decode) {
                await img.decode();
            } else {
                await new Promise((resolve, reject) => {
                    img.onload = resolve;
                    img.onerror = reject;
                });
            }

            const overlay = document.createElement("div");
            overlay.className = "pdf-cover-overlay";

            const content = document.createElement("div");
            content.className = "pdf-cover-content";

            const kicker = document.createElement("div");
            kicker.className = "pdf-cover-kicker";
            kicker.textContent = "CHESS TACTICS COLLECTION";

            const heading = document.createElement("div");
            heading.className = "pdf-cover-title";
            heading.textContent = safeTitle;

            const line = document.createElement("div");
            line.className = "pdf-cover-line";

            const footer = document.createElement("div");
            footer.className = "pdf-cover-footer";
            footer.textContent = "PUZZLE BOOK";

            content.append(kicker, heading, line, footer);
            page.append(overlay, content);

        } else {
            page.classList.add("pdf-cover-plain");

            const frame = document.createElement("div");
            frame.className = "plain-frame";

            const content = document.createElement("div");
            content.className = "plain-content";

            const kicker = document.createElement("div");
            kicker.className = "plain-kicker";
            kicker.textContent = "CHESS TACTICS";

            const heading = document.createElement("div");
            heading.className = "plain-title";
            heading.textContent = safeTitle;

            const line = document.createElement("div");
            line.className = "plain-line";

            const footer = document.createElement("div");
            footer.className = "plain-footer";
            footer.textContent = "A COLLECTION OF PUZZLES";

            content.append(kicker, heading, line, footer);
            page.append(frame, content);
        }

        return page;
    };

    function initialize() {
        addCoverStyles();
        createCoverControls();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }
})();
