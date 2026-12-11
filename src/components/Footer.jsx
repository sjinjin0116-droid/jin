export default function Footer() {
    return (
        <footer className="footer" id="contact">
            <div className="inner footer-inner">
                <a className="logo" href="#top">
                    <strong>Kim Yeon jin</strong>
                    <span>Creative Portfolio</span>
                </a>
                <nav className="footer-nav">
                    <a href="#work">Work</a>
                    <a href="#profile">Profile</a>
                    <a href="#project">Project</a>
                    <a href="#contact">Contact</a>
                </nav>
                <div className="footer-right">
                    <div className="sns">

                        <span><img alt="YouTube" src="/img/icon_youtube_w.png" /></span>
                        <span>아이콘</span>
                        <span>아이콘</span>
                    </div>
                    <small>© 2026 Kim Yeon jin. All rights reserved.</small>
                </div>
            </div>
        </footer>
    );
}