// The form keeps what was typed when a request never reached the application.
for (const type of ["htmx:responseError", "htmx:sendError"]) {
  document.addEventListener(type, () => {
    const notice = document.getElementById("contact-failure");
    if (notice) notice.hidden = false;
  });
}
// A boosted link only swaps the body, so a tab opened before a deploy would keep
// its old stylesheet and script. When the new page links other asset versions,
// load it in full instead.
const assetVersions = (html) => (html.match(/\/static\/[\w.-]+\?v=[0-9a-f]+/g) ?? []).join(" ");

document.addEventListener("htmx:beforeSwap", (event) => {
  if (!event.detail.boosted) return;
  const incoming = assetVersions(event.detail.xhr.responseText);
  if (incoming && incoming !== assetVersions(document.head.innerHTML)) {
    event.detail.shouldSwap = false;
    window.location.assign(event.detail.xhr.responseURL);
  }
});

document.addEventListener("htmx:beforeRequest", () => {
  const notice = document.getElementById("contact-failure");
  if (notice) notice.hidden = true;
});
