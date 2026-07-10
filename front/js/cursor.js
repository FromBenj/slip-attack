export default function secretCursor() {
    let jPressCount = 0;
    let jPressTimer = null;
    document.body.style.cursor = 'initial';

    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() !== 'j') return;
        jPressCount++;
        clearTimeout(jPressTimer);

        if (jPressCount === 3) {
            console.log('J pressed 3 times quickly!');
            jPressCount = 0;
            const cursorStyle = document.body.style.cursor;
            const isCustom = cursorStyle !== "initial";
            if(!isCustom) {
                document.body.style.cursor = `url('/images/website/jojo-head.png'), auto`;
            } else {
                document.body.style.cursor = 'initial';
            }
            return;
        }

        jPressTimer = setTimeout(() => {
            jPressCount = 0;
        }, 500);
    });
}
