# Back to Top Button UI Upgrade

Runnable reconstruction of the supplied 11.1-second screen recording.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Recreated from the video
- Header: `BACK TO TOP BUTTON UI UPGRADE` and `HTML | CSS`
- Basic Button: blue circular arrow button; hover expands to show `Back to Top`.
- Premium Button: glowing blue gradient circle; hover expands to 214px, reveals the label and animates the arrow.
- Fixed floating controls appear after scrolling and smoothly return to the top.
- Responsive layout and reduced-motion support.

## Readable source code extracted from the video
The visible premium HTML uses:
```html
<section class="button-card premium-card">
  <div class="preview-area">
    <button class="premium-button">
      <span class="premium-text">Back to Top</span>
      <span class="premium-icon">
        <i class="fa-solid fa-arrow-up"></i>
      </span>
    </button>
  </div>
</section>
```

The readable CSS values shown in the screen recording:
```css
.premium-button {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 40px;
  background: linear-gradient(135deg, #55c7ff, #4d8dff);
  color: #ffffff;
  cursor: pointer;
  box-shadow:
    0 8px 20px rgba(77, 141, 255, 0.68),
    0 0 5px rgba(85, 199, 255, 0.26);
  transition: width 0.8s cubic-bezier(.22, 1, -.36, 1),
    border-radius 0.8s ease,
    transform 0.6s ease,
    box-shadow 0.6s ease;
}
.premium-button:hover {
  width: 214px;
  transform: translateY(-4px);
  box-shadow:
    0 14px 28px rgba(77, 141, 255, 0.68),
    0 0 6px rgba(85, 199, 255, 0.26);
}
.premium-button:hover .premium-text {
  opacity: 1;
  transform: translateX(0);
  transition-delay: 0.12s;
}
.premium-button:hover .premium-icon {
  transform: translateY(-55px);
}
```

The tiny code panels do not make every line reliably readable. The implementation preserves the clearly legible HTML structure and CSS values, then adds JavaScript for the working scroll-to-top behavior. This is not a byte-for-byte transcription of the entire original source. The video identifies HTML and CSS; the JS here supplies functional page-scroll behavior.
