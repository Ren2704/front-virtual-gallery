import './PhotoUpload.css';
import {useEffect} from "react";

function PhotoUpload() {
    useEffect(() => {
        const photoInput = document.getElementById('photoInput');
        const preview = document.getElementById('preview');

        if (photoInput && preview) {
            photoInput.addEventListener('change', function () {
                const file = this.files[0];

                if (file) {
                    const reader = new FileReader();

                    reader.onload = function (e) {
                        preview.src = e.target.result;
                    }

                    reader.readAsDataURL(file);
                }
            });
        }
    }, []);

    return (
        <div className="photo-upload-section">
            <h2>Фотография</h2>
            <label className="upload-box">
                <input type="file" id="photoInput" accept="image/jpeg" />
                <div className="upload-content">
                    📷 Нажмите для выбора фото
                </div>
            </label>
            <div className="preview-wrapper">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png"
                    id="preview"
                    alt="Предпросмотр"
                />
            </div>
            <input
                type="text"
                className="url-input"
                placeholder="Или вставьте URL изображения"
            />
            <span className="support-text">
                Поддержка jpg
            </span>
        </div>
    );
}

export default PhotoUpload;
