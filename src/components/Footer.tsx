import "./Closing.css"
export default function Footer() {
  return (
    <footer className="closing-footer">
      <div className="container">
        <div className="closing-footer-inner">
          <p>© {new Date().getFullYear()} Raudatul Jannah</p>
        </div>
      </div>
    </footer>
  )
}
