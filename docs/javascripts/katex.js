document$.subscribe(({ body }) => {
  for (const math of body.querySelectorAll(".arithmatex")) {
    renderMathInElement(math, {
      delimiters: [
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
    });
  }
});
