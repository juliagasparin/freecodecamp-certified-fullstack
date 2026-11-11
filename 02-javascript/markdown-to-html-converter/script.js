const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  const input = markdownInput.value;
  let lines = input.split("\n");

  let convertedLines = lines.map((line) => {
    let result = line;

    const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    result = result.replace(imgRegex, '<img alt="$1" src="$2">');

    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    result = result.replace(linkRegex, '<a href="$2">$1</a>');

    const boldRegex = /(\*\*|__)(.*?)\1/g;
    result = result.replace(boldRegex, "<strong>$2</strong>");

    const italicRegex = /(\*|_)(.*?)\1/g;
    result = result.replace(italicRegex, "<em>$2</em>");

    const h3Regex = /^\s*### (.*)$/;
    const h2Regex = /^\s*## (.*)$/;
    const h1Regex = /^\s*# (.*)$/;
    const blockquoteRegex = /^\s*> (.*)$/;

    if (h3Regex.test(result)) {
      result = result.replace(h3Regex, "<h3>$1</h3>");
    } else if (h2Regex.test(result)) {
      result = result.replace(h2Regex, "<h2>$1</h2>");
    } else if (h1Regex.test(result)) {
      result = result.replace(h1Regex, "<h1>$1</h1>");
    } else if (blockquoteRegex.test(result)) {
      result = result.replace(blockquoteRegex, "<blockquote>$1</blockquote>");
    }

    return result;
  });

  return convertedLines.join("");
}

markdownInput.addEventListener("input", () => {
  const html = convertMarkdown();
  htmlOutput.textContent = html;
  preview.innerHTML = html;
});