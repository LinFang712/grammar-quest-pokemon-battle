# Grammar Quest – TOEIC Grammar Adventure

Ứng dụng mini-game học ngữ pháp TOEIC bằng HTML, CSS và JavaScript thuần. Dự án không cần Node.js, npm, framework hoặc backend.

## Cấu trúc

- `index.html`: cấu trúc giao diện và các màn hình.
- `style.css`: giao diện desktop/mobile, thẻ bài học, đấu trường và màn hình kết quả.
- `game.js`: dữ liệu 26 chapter, nội dung bài học và logic game, checkpoint, kỳ thi, lưu tiến độ. `questions-extra.js` chứa ngân hàng câu hỏi tĩnh 1.040 câu.

## Chạy bằng Visual Studio Code

1. Giải nén thư mục dự án.
2. Mở Visual Studio Code → `File` → `Open Folder` → chọn `grammar-quest-game`.
3. Cài extension **Live Server** của Ritwick Dey nếu chưa cài.
4. Nhấp phải `index.html` → `Open with Live Server`.
5. Website sẽ mở trên trình duyệt. Có thể mở địa chỉ LAN do Live Server cung cấp từ điện thoại khi máy tính và điện thoại cùng mạng Wi-Fi.

Không mở trực tiếp file `game.js`; hãy chạy `index.html` bằng Live Server.

## Nội dung học

- 26 chapter theo thứ tự giáo trình Ngữ pháp TOEIC.
- Mỗi chapter có tóm tắt lý thuyết, công thức, dấu hiệu nhận biết, ví dụ Anh–Việt, lưu ý TOEIC và mục tiêu học tập.
- Mỗi chapter có 40 câu: 20 câu theo dạng bài trong giáo trình và 20 câu luyện tập bổ sung, tổng cộng 1.040 câu.
- Câu hỏi được xây dựng theo cấu trúc, dạng bài và chủ điểm của từng bài trong giáo trình. Các câu bị thiếu trong PDF được tự biên soạn bổ sung; đáp án và giải thích tiếng Việt được xây dựng riêng.

## Cơ chế mở khóa và kiểm tra

- Chapter 01 mở khóa từ đầu.
- Hoàn thành chapter với độ chính xác ít nhất 70% để ghi nhận hoàn thành.
- Sau Chapter 03, 06, 09, 12, 15, 18, 21 và 24 sẽ mở một checkpoint gồm 9 câu: 3 câu từ mỗi chapter trong nhóm.
- Vượt checkpoint từ 70% để mở nhóm chapter tiếp theo.
- Sau khi hoàn thành đủ 26 chapter, mở Final Grammar Exam gồm 52 câu (2 câu/chapter), thời gian 45 phút.
- Kết quả, XP, chapter đã hoàn thành và checkpoint đã vượt qua được lưu trong LocalStorage của trình duyệt.

## Đưa lên điện thoại

Bản hiện tại là website responsive, có thể chơi bằng trình duyệt điện thoại. Để mở từ điện thoại trong cùng mạng Wi-Fi, mở địa chỉ LAN mà Live Server hiển thị, thay vì địa chỉ `127.0.0.1` hoặc `localhost` trên máy tính.

Dự án hiện chưa được đóng gói thành ứng dụng Android/iOS native và chưa có chế độ offline PWA. Có thể thêm PWA hoặc Capacitor ở giai đoạn tiếp theo sau khi nội dung đã được kiểm thử trên trình duyệt thật.

## Xóa tiến độ để chơi lại từ đầu

Mở Developer Tools của trình duyệt → Application → Local Storage → chọn địa chỉ dự án → xóa khóa:

`grammarQuestFull26_v1`

Sau đó tải lại trang.

## Tham chiếu giáo trình

Các chủ điểm và thứ tự chapter dựa trên tài liệu “Ngữ pháp TOEIC” do người dùng cung cấp. Mục lục bản PDF thiếu dòng Bài 21, nhưng phần nội dung của giáo trình xác nhận Bài 21 là “Giản lược mệnh đề quan hệ”, nằm giữa Bài 20 và Bài 22.

## Giao diện đấu Pokémon & cửa hàng (bản mới)

- `battle.js`, `battle.css`: đấu trường kiểu Pokémon cho chế độ Chapter và Checkpoint (đáp án A–D là 4 "chiêu thức"; trả lời đúng thì bạn tấn công, sai thì quái vật tấn công). Final Exam giữ giao diện thi cũ.
- Xu 🪙 nhận được sau mỗi trận (đã có sẵn trong `progress.coins`) dùng trong Cửa hàng (nút 👕 trên thanh trên cùng) để mua trang phục, thú cưng và phụ kiện cho pet.
- Dữ liệu sở hữu/trang bị lưu trong LocalStorage cùng khóa tiến độ hiện tại (`progress.owned`, `progress.equipped`).

## Ngân hàng câu hỏi

- Mỗi chương có đúng 40 câu cố định: 20 câu dựa trên dạng bài và chủ điểm của phần bài tập trong giáo trình người dùng cung cấp, cộng 20 câu luyện tập mới được biên soạn theo cùng chủ điểm và độ khó.
- Bộ bài tập PDF có 19 câu đọc được ở Bài 11 và 11 câu ở Bài 26; phần còn thiếu được tự biên soạn bổ sung để mỗi bài có đủ 20 câu theo giáo trình. Câu chữ OCR được chuẩn hóa.
- Không dùng cơ chế nhân bản/đổi tên câu hỏi khi chạy ứng dụng. Toàn bộ 40 câu của từng chương được khai báo tĩnh trong `questions-extra.js`.
- Mỗi Chapter Battle lấy ngẫu nhiên 20 câu từ pool 40 câu, không lặp trong cùng lượt; đáp án và giải thích tiếng Việt đi kèm từng câu.

## Cập nhật trong bản chỉnh sửa
- Bộ sưu tập 90 linh thú được thu nhỏ nhẹ trong khung ảnh để tạo khoảng đệm quanh nhân vật và bục tròn, hạn chế cảm giác sát/cụt mép.
- Hiệu ứng âm thanh được tạo trực tiếp bằng Web Audio API: lửa tí tách, nước/sóng, lá xào xạc, gió điện, chuông vũ trụ và âm trầm thần thoại. Có nút bật/tắt âm thanh ở màn hình Quiz; lựa chọn được lưu trên trình duyệt.
- Mỗi chapter có ngân hàng 40 câu; mỗi lượt Chapter Battle lấy ngẫu nhiên 20 câu không lặp trong cùng lượt.
