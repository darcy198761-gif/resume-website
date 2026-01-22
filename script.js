// 导航栏滚动效果
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('py-2', 'shadow-md');
        navbar.classList.remove('py-4', 'shadow-sm');
    } else {
        navbar.classList.add('py-4', 'shadow-sm');
        navbar.classList.remove('py-2', 'shadow-md');
    }
});

// 移动端菜单
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    // 切换图标
    const icon = menuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // 关闭移动菜单（如果打开）
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = menuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // 考虑导航栏高度
                behavior: 'smooth'
            });
        }
    });
});



// 联系表单处理
const contactForm = document.querySelector('form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = contactForm.querySelector('input[name="name"]');
        const emailInput = contactForm.querySelector('input[name="email"]');
        const messageInput = contactForm.querySelector('textarea[name="message"]');
        
        // 简单的表单验证
        if (nameInput.value && emailInput.value && messageInput.value) {
            // 模拟表单提交
            alert('消息发送成功！我们会尽快与您联系。');
            // 清空表单
            nameInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
        } else {
            alert('请填写所有必填字段。');
        }
    });
}

// 页面加载动画
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// 添加动画效果的元素
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.card-hover, .bg-light');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.classList.add('opacity-100', 'translate-y-0');
            element.classList.remove('opacity-0', 'translate-y-8');
        }
    });
};

// 初始化动画类
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.card-hover, .bg-light');
    elements.forEach(element => {
        element.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-8');
    });
    
    // 触发一次动画检查
    animateOnScroll();
});

// 滚动时检查动画
window.addEventListener('scroll', animateOnScroll);