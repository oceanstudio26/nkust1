Revision 18 — Living Ocean Experience

內容：
- index.html：首頁結構與原始文字、連結、素材。
- style.css：原有柔和幾何風格，加上長週期環境動畫、動態文字與轉場。
- script.js：導覽、主題切換、活動跑馬燈及首頁影片設定。
- motion.js：逐字動態、重複進入視窗時重新播放，以及細微游標視差。
- assets/：原有活動照片素材。

本版重點：
1. 首頁主影片改為直接 YouTube iframe 靜音自動播放，參數與下方兩支影片採相同方式；不再使用點擊封面載入。
2. 移除影片封面、播放按鈕及「若無法播放」提示層。
3. 保留原本影片 ID、圖片、文字與連結。
4. 文字逐字進場，每次捲動離開再進入可重新播放；可見時另有低幅度、長週期的文字光感變化。
5. 幾何裝飾與影像採長週期緩慢變化，避免快速、過度的動畫。
6. 保留 prefers-reduced-motion 無障礙設定。

使用方式：
1. 解壓縮整個資料夾。
2. 使用 VS Code 開啟資料夾。
3. 使用 Live Server 啟動 index.html。不要以 file:// 直接開啟。

影片注意：
- 自動播放使用 mute=1，因為多數瀏覽器會限制有聲自動播放。
- YouTube 仍可能因影片擁有者的嵌入限制、瀏覽器政策、網路環境或 Referer 傳遞問題而無法播放。若下方兩支可播放而首頁主影片仍不可播放，應進一步確認該影片本身是否允許嵌入，以及實際部署網域是否正常傳遞 Referer。


Revision 19 update:
- The opening animation now displays the official center logo in its original colors on a light rounded panel; removed the white-invert filter that made the mark appear entirely white.
- The hero iframe now uses the exact YouTube embed parameter pattern currently exposed by the center's official homepage for video e2Wpd3mLwVQ (muted autoplay, no visible controls, inline loop playlist).
- Removed the extra explicit referrerpolicy attribute from the hero iframe to follow the official page's iframe behavior.
- The hero player remains a direct iframe from page load; no click-to-load poster or fallback message was added.
- Note: code cannot override YouTube-side embed restrictions or browser/network autoplay policies. The official page exposes the same video ID and embed parameters, but playback still needs to be verified in the user's browser. If it remains unavailable while the lower videos play, the remaining cause may be video-specific YouTube permissions or availability rather than the page layout.

- Additional playback compatibility: the hero iframe now explicitly sends the page referrer on HTTPS-to-HTTPS requests (`no-referrer-when-downgrade`) to help avoid YouTube Error 153 when running from localhost. Browser privacy settings or YouTube video-level restrictions can still prevent playback.


Revision 21 — Hero video compatibility update
- Kept the original hero video ID e2Wpd3mLwVQ and muted autoplay / loop behavior.
- Aligned the hero iframe's referrer policy with the two lower YouTube iframes: strict-origin-when-cross-origin.
- Added playsinline=1 and retained eager loading.
- Kept the hero video without visible controls, preserving the intended visual design.
- This change addresses an iframe configuration difference; actual playback still depends on YouTube embed permission, browser policy, and the site origin/referrer. Verify through Live Server or the deployed HTTPS site.

Revision 22 — YouTube overlay layout adjustment
- Main hero title moved to the upper-right area to avoid the central YouTube playback overlay.
- Both lower feature videos now use controls=0 and disablekb=1 to reduce visible player controls, matching the hero presentation.
- Responsive positioning added for mobile widths.
- YouTube may still display its own title/branding or transient overlays; these are inside a cross-origin iframe and cannot be completely removed by page CSS.
- Keep using the Live Server URL with localhost (same port and path) for the tested Referer behavior, e.g. http://localhost:5500/revision21/index.html if the project folder is named revision21.
