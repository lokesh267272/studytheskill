// React hoists this async script into the document head on content pages.
export function AdSense() {
    return (
        <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6435345827965097"
            crossOrigin="anonymous"
        />
    );
}
