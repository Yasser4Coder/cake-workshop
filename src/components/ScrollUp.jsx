export default function ScrollUp({ show }) {
  return (
    <a href="#" className={`scrollup ${show ? 'show-scroll' : ''}`} id="scroll-up" aria-label="Scroll to top">
      <i className="ri-arrow-up-line" />
    </a>
  )
}
