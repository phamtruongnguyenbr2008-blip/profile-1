// Khởi tạo tương tác cho thẻ giới thiệu cá nhân
document.addEventListener('DOMContentLoaded', () => {
    const skillTags = document.querySelectorAll('.skill-tag');

    // Cho phép nhấn vào thẻ kỹ năng để đánh dấu nổi bật
    skillTags.forEach((tag) => {
        tag.addEventListener('click', () => {
            tag.classList.toggle('is-active');
        });
    });

    // Đóng/mở hộp thoại Form liên hệ khi nhấn "Liên hệ ngay"
    const openModalBtn = document.getElementById('openContactModal');
    const closeModalBtn = document.getElementById('closeContactModal');
    const contactModal = document.getElementById('contactModal');

    if (openModalBtn && closeModalBtn && contactModal) {
        const toggleModal = (isOpen) => {
            contactModal.classList.toggle('is-open', isOpen);
            contactModal.setAttribute('aria-hidden', String(!isOpen));
        };

        openModalBtn.addEventListener('click', () => toggleModal(true));
        closeModalBtn.addEventListener('click', () => toggleModal(false));

        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) toggleModal(false);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && contactModal.classList.contains('is-open')) {
                toggleModal(false);
            }
        });
    }

    // Xử lý kiểm tra và gửi Form liên hệ
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const fullName = document.getElementById('fullName').value.trim();
            const emailOrId = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Kiểm tra dữ liệu đầu vào
            if (!fullName || !emailOrId || !message) {
                showFormMessage('Vui lòng điền đầy đủ Họ tên, MSSV/Email và Nội dung lời nhắn.', 'error');
                return;
            }

            if (emailOrId.includes('@')) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailOrId)) {
                    showFormMessage('Email chưa đúng định dạng. Vui lòng kiểm tra lại.', 'error');
                    return;
                }
            }

            // Gửi dữ liệu tới Google Apps Script Web App (thay URL thật khi triển khai)
            const GAS_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
            try {
                await sendToGoogleSheet(GAS_URL, { fullName, email: emailOrId, message });
                showFormMessage('Đã ghi nhận thông tin hợp lệ! (Hãy gắn URL Apps Script thật để lưu dữ liệu)', 'success');
                contactForm.reset();
            } catch (error) {
                showFormMessage('Không thể kết nối máy chủ. Vui lòng thử lại sau.', 'error');
            }
        });
    }

    // Hiển thị thông báo lỗi/thành công ngay dưới Form
    function showFormMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type === 'error' ? 'is-error' : 'is-success'}`;
    }

    // Hàm fetch() tương thích Google Apps Script Web App
    async function sendToGoogleSheet(url, payload) {
        if (url.includes('YOUR_SCRIPT_ID')) {
            return Promise.resolve();
        }
        return fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    }
});
