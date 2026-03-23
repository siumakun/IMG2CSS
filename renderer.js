let base64Data = null;
let generatedCSS = '';
let generatedHTML = '';

async function loadImage() {
  const base64 = await window.api.selectImage();
  if (!base64) return;

  base64Data = base64;

  const preview = document.getElementById('preview');
  preview.innerHTML = `<img class="preview" src="data:image/png;base64,${base64}" />`;
}

function generate() {
  if (!base64Data) return;

  // CSSファイル
  generatedCSS = `.img{width:100%;height:100vh;background-image:url(data:image/png;base64,${base64Data});background-size:contain;background-repeat:no-repeat;background-position:center;}`;

  // HTML（CSSを外部読み込み）
  generatedHTML = `<!DOCTYPE html><html><head><meta charset="UTF-8"><link rel="stylesheet" href="style.css"></head><body><div class="img"></div></body></html>`;
}

// ボタン処理

document.getElementById('loadBtn').onclick = loadImage;

document.getElementById('convertBtn').onclick = () => {
  generate();
  alert('生成完了');
};

document.getElementById('saveCssBtn').onclick = () => {
  if (!generatedCSS) return;
  window.api.saveCSS(generatedCSS);
};

document.getElementById('saveHtmlBtn').onclick = () => {
  if (!generatedHTML) return;
  window.api.saveHTML(generatedHTML);
};
