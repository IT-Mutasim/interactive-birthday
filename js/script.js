const text1 = "Happy Birthday to You!";
const text2 =  "I have a surprise for you,<br>wanna see?";
const textNo = "Perrty please ";

function typeWriter(element, htmlContent, speed, callback) {
    element.innerHTML = '';
    let i = 0;
    let isTag = false;
    let text = '';

    function type() {
        if (i < htmlContent.length) {
            let char = htmlContent.charAt(i);
            if (char === '<') isTag = true;
            text += char;
            if (char === '>') isTag = false;

            element.innerHTML = text;
            i++;
            
            if (isTag) {
                type(); 
            } else {
                setTimeout(type, speed);
            }
        } else {
            if (callback) callback();
        }
    }
    type();
}

window.onload = () => {
    const title1 = document.getElementById('title-1');
    typeWriter(title1, text1, 70); 
};

function goToPage(pageId) {
    document.querySelectorAll('.page-card').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');

    const subTextNo = document.getElementById('sub-text-no');
    subTextNo.classList.remove('pop-in');

    if(pageId === 'page-1') {
        typeWriter(document.getElementById('title-1'), text1, 70);
    }
    else if(pageId === 'page-2') {
        const title2 = document.getElementById('title-2');
        typeWriter(title2, text2, 45); 
    }
    else if(pageId === 'page-no') {
        const titleNo = document.getElementById('title-no');
        typeWriter(titleNo, textNo, 60, function() {
            subTextNo.classList.add('pop-in');
        });
    }
    else if(pageId === 'page-cake') {
        const audio = document.getElementById('hbd-song');
        if (audio) {
            audio.volume = 0.4;
            audio.play().catch(e => console.log("الصوت بانتظار تفاعل المستخدم"));
        }
    }
}

// توليد نجوم ناعمة
const starsContainer = document.getElementById('stars-container');
for(let i = 0; i < 28; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.innerText = '✦';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.fontSize = (Math.random() * 12 + 8) + 'px';
    star.style.animationDelay = (Math.random() * 3) + 's';
    starsContainer.appendChild(star);
}