document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('validator-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const successMessage = document.getElementById('success-message');

    // メールアドレスの正規表現 (簡易版)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        successMessage.style.display = 'none';

        // 1. メールアドレスの判定
        const emailValue = emailInput.value.trim();
        if (!emailValue) {
            showError(emailInput, emailError, 'メールアドレスを入力してください');
            isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, emailError, '正しいメールアドレスの形式で入力してください');
            isValid = false;
        } else {
            showSuccess(emailInput, emailError, 'OK');
        }

        // 2. パスワードの判定
        const passwordValue = passwordInput.value;
        if (!passwordValue) {
            showError(passwordInput, passwordError, 'パスワードを入力してください');
            isValid = false;
        } else if (passwordValue.length < 8) {
            showError(passwordInput, passwordError, 'パスワードは8文字以上で入力してください');
            isValid = false;
        } else {
            showSuccess(passwordInput, passwordError, 'OK');
        }

        // すべてOKの場合のみメッセージを表示
        if (isValid) {
            successMessage.style.display = 'block';
        }
    });

    // エラー表示処理
    function showError(input, errorElement, message) {
        input.classList.remove('is-success');
        input.classList.add('is-error');
        errorElement.textContent = message;
        errorElement.className = 'validation-message error';
    }

    // 成功表示処理
    function showSuccess(input, errorElement, message) {
        input.classList.remove('is-error');
        input.classList.add('is-success');
        errorElement.textContent = message;
        errorElement.className = 'validation-message success';
    }

    // リアルタイムで入力が変更されたらエラー状態をリセットする
    [emailInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('is-error', 'is-success');
            const errorElement = document.getElementById(`${input.id}-error`);
            errorElement.textContent = '';
            successMessage.style.display = 'none';
        });
    });
});
