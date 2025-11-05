import React from 'react'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Khai — Demo site</h1>
        <p>Website dựng từ template <a href="https://github.com/thanhphat365/khai" target="_blank" rel="noreferrer">thanhphat365/khai</a></p>
      </header>

      <main>
        <p>Đây là một ví dụ nhỏ để bạn có thể deploy lên Netlify. Thay nội dung trong <code>src/</code> theo ý bạn.</p>
        <p>Build command: <code>npm run build</code>. Publish directory: <code>dist</code>.</p>
      </main>

      <footer>
        <small>Generated for Netlify deployment demo.</small>
      </footer>
    </div>
  )
}
