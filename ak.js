
function updateAnswerNumbers() {
    const input = document.getElementById("answerInput");
    const lines = input.value.split("\n");

    const numbers = lines.map((_, index) =>
        String(index + 1).padStart(3, "0")
    );

    document.getElementById("answerNumbers").textContent =
        numbers.join("\n");

    const entered = lines.filter(line => line.trim()).length;

    document.getElementById("answerStatus").textContent =
        `${entered} answers entered across ${lines.length} positions.`;
}

document.getElementById("answerInput")
    .addEventListener("input", updateAnswerNumbers);



function createAnswerPages(answers, title) {

    const entries = answers
        .map((answer, index) => ({
            number: index + 1,
            answer: answer.trim()
        }))
        .filter(item => item.answer !== "");

    if (entries.length === 0) return [];

    const pages = [];
    const perPage = 24;
    const totalPages = Math.ceil(entries.length / perPage);

    for (let p = 0; p < totalPages; p++) {

        const page = document.createElement("div");
        page.className = "pdf-page answer-page";

        const header = document.createElement("div");
        header.className = "page-header";

        const heading = document.createElement("div");
        heading.className = "page-title";
        heading.textContent = "Answer Key";

        const pageNumber = document.createElement("div");
        pageNumber.className = "page-number";
        pageNumber.textContent =
            `ANSWERS ${p + 1} / ${totalPages}`;

        header.append(heading, pageNumber);
        page.appendChild(header);

        const subtitle = document.createElement("p");
        subtitle.textContent = title || "Chess Tactics Collection";
        subtitle.style.cssText =
            "font-size:12px;color:#777;margin:0 0 20px;";

        page.appendChild(subtitle);

        const list = document.createElement("div");

        list.style.cssText = `
            display:flex;
            flex-direction:column;
            gap:0;
        `;

        const batch = entries.slice(
            p * perPage,
            (p + 1) * perPage
        );

        batch.forEach(item => {

            const row = document.createElement("div");

            row.style.cssText = `
                display:flex;
                gap:20px;
                padding:13px 10px;
                border-bottom:1px solid #e5e7eb;
                font-size:13px;
                align-items:flex-start;
            `;

            const number = document.createElement("strong");
            number.style.cssText =
                "width:75px;flex-shrink:0;color:#34445d;";

            number.textContent =
                `PUZZLE ${String(item.number).padStart(3, "0")}`;

            const answer = document.createElement("span");
            answer.style.cssText =
                "color:#252a35;white-space:pre-wrap;overflow-wrap:anywhere;";

            answer.textContent = item.answer;

            row.append(number, answer);
            list.appendChild(row);
        });

        page.appendChild(list);

        const footer = document.createElement("div");
        footer.className = "page-footer";

        footer.innerHTML = "";

        const left = document.createElement("span");
        left.textContent = "CHESS TACTICS COLLECTION";

        const right = document.createElement("span");
        right.textContent = `ANSWER PAGE ${p + 1}`;

        footer.append(left, right);
        page.appendChild(footer);

        pages.push(page);
    }

    return pages;
}
