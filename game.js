"use strict";

/*
 * GRAMMAR QUEST - FULL 26 CHAPTERS
 * Nội dung ngữ pháp được diễn giải theo giáo trình TOEIC Grammar của người dùng.
 * Ngân hàng 40 câu/chapter được gắn tĩnh từ questions-extra.js.
 */

const STORE_KEY = "grammarQuestFull26_v1";
const PASS_MARK = 70;
const QUIZ_SIZE = 20; // each chapter battle draws this many random questions from the chapter pool
const CHECKPOINTS = [3, 6, 9, 12, 15, 18, 21, 24];
const QUESTION_LABELS = ["A", "B", "C", "D"];
const q = (text, options, answer, explanation) => ({ text, options, answer, explanation });
const chapter = (id, title, enTitle, pages, summary, rules, patterns, signals, examples, tips, objectives, questions) => ({
  id, title, enTitle, pages, summary, rules, patterns, signals, examples, tips, objectives, questions
});

const CHAPTERS = [
  chapter(1, "Hiện tại đơn và hiện tại tiếp diễn", "Present Simple & Present Continuous", "7–12",
    "Phân biệt thói quen, sự thật, lịch trình với hành động đang diễn ra hoặc tình huống tạm thời ở hiện tại.",
    [
      ["Present Simple – hiện tại đơn", "Dùng để diễn tả thói quen, hành động lặp lại, sự thật hiển nhiên và lịch trình cố định. Với he/she/it hoặc danh từ số ít, động từ thường thêm -s/-es."],
      ["Present Continuous – hiện tại tiếp diễn", "Dùng cho hành động đang xảy ra tại thời điểm nói, tình huống tạm thời hoặc kế hoạch đã sắp xếp trong tương lai gần. Cần chia đúng am/is/are theo chủ ngữ."],
      ["Động từ chỉ trạng thái", "Các động từ như know, understand, believe, want, need, love, own thường diễn tả trạng thái nên không dùng ở tiếp diễn trong nghĩa thông thường."],
      ["Lịch trình và mệnh đề thời gian", "Lịch trình có giờ cố định thường dùng hiện tại đơn. Sau when, as soon as, until trong mệnh đề thời gian nói về tương lai, thường dùng hiện tại đơn thay vì will."]
    ],
    [["Khẳng định hiện tại đơn", "S + V(s/es) · I work / She works"], ["Phủ định & nghi vấn", "S + do/does not + V · Do/Does + S + V?"], ["Hiện tại tiếp diễn", "S + am/is/are + V-ing"], ["Phủ định & nghi vấn tiếp diễn", "S + am/is/are not + V-ing · Am/Is/Are + S + V-ing?"]],
    ["often / usually / always / sometimes", "every day / every week", "now / right now / at the moment", "Look! / Listen!", "this week / these days (tình huống tạm thời)"],
    [["She usually checks the invoices in the morning.", "Cô ấy thường kiểm tra hóa đơn vào buổi sáng."], ["The team is preparing a presentation right now.", "Nhóm đang chuẩn bị bài thuyết trình ngay lúc này."], ["The train leaves at 6:30 tomorrow.", "Tàu khởi hành lúc 6 giờ 30 ngày mai theo lịch."], ["I will call you as soon as I arrive.", "Tôi sẽ gọi bạn ngay khi tôi đến nơi."]],
    ["Không thêm -s sau does/doesn't: Does she work? (không phải works).", "Không dùng am/is/are với mọi động từ thường ở hiện tại đơn.", "Không máy móc dùng tiếp diễn với know, believe, want, own, understand.", "Phân biệt dấu hiệu tần suất (usually) với thời điểm đang diễn ra (now)."],
    ["Nhận biết thói quen và sự thật.", "Tạo câu khẳng định, phủ định và nghi vấn đúng cấu trúc.", "Phân biệt hành động đang diễn ra với hành động thường xuyên."],
    [
      q("My brother usually _____ to work by bus.", ["go", "goes", "is going", "going"], 1, "Usually diễn tả thói quen; chủ ngữ số ít my brother nên động từ thêm -es: goes."),
      q("Please be quiet. The manager _____ on the phone.", ["talks", "talk", "is talking", "are talking"], 2, "Please be quiet cho biết hành động đang diễn ra. The manager là số ít: is talking."),
      q("Water _____ at 100°C under standard pressure.", ["boils", "is boiling", "boil", "boiling"], 0, "Đây là sự thật khoa học nên dùng hiện tại đơn. Water là danh từ không đếm được, chia số ít: boils."),
      q("I _____ what you mean. Could you explain it again?", ["am not understanding", "doesn't understand", "don't understand", "not understand"], 2, "Understand thường là động từ chỉ trạng thái, dùng hiện tại đơn. Với I, phủ định là don't understand."),
      q("Look! The children _____ across the playground.", ["run", "runs", "are running", "is running"], 2, "Look! là dấu hiệu hành động đang diễn ra. The children số nhiều nên dùng are running."),
      q("The flight to Singapore _____ at 9:15 tomorrow morning.", ["is leaving", "leave", "leaves", "leaving"], 2, "Lịch trình vận chuyển cố định thường dùng hiện tại đơn: the flight leaves."),
      q("She _____ coffee, but she _____ tea at the moment.", ["usually drinks / is having", "is usually drinking / has", "drink / has", "drinks / have"], 0, "Usually nói thói quen (drinks); at the moment chỉ tình huống đang diễn ra (is having)."),
      q("I will send the file as soon as I _____ the report.", ["will finish", "finish", "am finishing", "finishes"], 1, "Trong mệnh đề thời gian bắt đầu bằng as soon as, dùng hiện tại đơn để nói tương lai." )
    ]),

  chapter(2, "Hiện tại hoàn thành và hiện tại hoàn thành tiếp diễn", "Present Perfect & Present Perfect Continuous", "13–18",
    "Học cách liên hệ quá khứ với hiện tại, dùng since/for và phân biệt kết quả với quá trình kéo dài.",
    [
      ["Present Perfect", "Dùng cho trải nghiệm không nêu thời điểm cụ thể, hành động vừa xảy ra, hành động lặp lại đến hiện tại hoặc bắt đầu trong quá khứ và còn liên quan tới hiện tại."],
      ["Present Perfect Continuous", "Nhấn mạnh quá trình hoặc khoảng thời gian của hành động bắt đầu trong quá khứ và vẫn tiếp diễn, thường trả lời câu hỏi How long?"],
      ["Since và for", "Since đi với mốc bắt đầu (since Monday, since 2020); for đi với khoảng thời gian (for two hours, for three years)."],
      ["Các trạng từ thường gặp", "Just, already, yet, recently, lately, so far, up to now, ever và never thường xuất hiện với hiện tại hoàn thành."],
      ["Been to và gone to", "Been to thường diễn tả đã đến và đã quay về; gone to diễn tả đã đi và hiện chưa trở về hoặc đang trên đường đi."]
    ],
    [["Present Perfect", "S + have/has + PII"], ["Present Perfect – phủ định/câu hỏi", "S + have/has not + PII · Have/Has + S + PII?"], ["Present Perfect Continuous", "S + have/has + been + V-ing"], ["Since / For", "since + mốc thời gian · for + khoảng thời gian"]],
    ["since + 2019 / Monday / I was young", "for + two weeks / six months", "just / already / yet", "so far / up to now / recently / lately", "all day / all morning / how long"],
    [["The company has opened three new branches this year.", "Công ty đã mở ba chi nhánh mới trong năm nay."], ["We have been waiting for the technician for an hour.", "Chúng tôi đã chờ kỹ thuật viên suốt một giờ."], ["Have you ever visited Da Nang?", "Bạn đã từng đến Đà Nẵng chưa?"], ["Anna has gone to the warehouse, so she is not here.", "Anna đã đi đến kho nên hiện không có ở đây."]],
    ["Không dùng present perfect với mốc quá khứ đã kết thúc như yesterday hoặc in 2018.", "Since chỉ mốc bắt đầu; for chỉ độ dài thời gian.", "Không phải động từ nào cũng dùng tiếp diễn; know, believe, own thường dùng hoàn thành đơn.", "Already thường ở câu khẳng định; yet thường ở cuối câu hỏi/phủ định."],
    ["Phân biệt hành động đã hoàn tất và quá trình đang kéo dài.", "Dùng đúng since/for và trạng từ thời gian.", "Phân biệt been to với gone to."],
    [
      q("Ms. Lee _____ with the company since 2018.", ["works", "worked", "has worked", "is working"], 2, "Since 2018 là mốc bắt đầu trong quá khứ còn liên hệ hiện tại: has worked."),
      q("The engineers _____ the new system all morning.", ["test", "have been testing", "are tested", "has tested"], 1, "All morning nhấn mạnh quá trình kéo dài đến hiện tại: have been testing."),
      q("We haven't received the delivery _____.", ["already", "just", "yet", "ever"], 2, "Yet thường dùng trong câu phủ định hoặc nghi vấn và thường đứng cuối câu."),
      q("This is the first time I _____ this software.", ["use", "used", "have used", "am using"], 2, "Sau cấu trúc This is the first time, dùng hiện tại hoàn thành: have used."),
      q("He _____ three reports so far today.", ["writes", "has written", "is writing", "had written"], 1, "So far today liên kết khoảng thời gian với hiện tại; nhấn mạnh kết quả đã hoàn thành: has written."),
      q("How long _____ you _____ English?", ["do / learn", "have / been learning", "are / learning", "did / learn"], 1, "How long hỏi thời lượng của hoạt động bắt đầu trước đây và còn tiếp diễn: have been learning."),
      q("Tom isn't at the office. He has _____ to a client meeting.", ["been", "gone", "being", "went"], 1, "Has gone to cho biết Tom đã đi và hiện không ở văn phòng."),
      q("I _____ her twice this week.", ["have called", "called", "am calling", "had called"], 0, "This week là khoảng thời gian chưa kết thúc; trải nghiệm/lần lặp đến hiện tại dùng have called.")
    ]),

  chapter(3, "Quá khứ đơn và quá khứ tiếp diễn", "Past Simple & Past Continuous", "19–23",
    "Phân biệt hành động đã kết thúc trong quá khứ với hành động đang diễn ra tại một thời điểm quá khứ.",
    [
      ["Past Simple", "Diễn tả hành động đã xảy ra và kết thúc trong quá khứ. Với động từ thường dùng V2/ed; câu phủ định và nghi vấn mượn did, sau did dùng động từ nguyên mẫu."],
      ["Past Continuous", "Diễn tả hành động đang diễn ra tại một thời điểm xác định trong quá khứ hoặc làm nền cho hành động khác xen vào."],
      ["Hai hành động trong quá khứ", "Khi một hành động đang diễn ra thì hành động khác xen vào, hành động nền dùng quá khứ tiếp diễn, hành động xen vào dùng quá khứ đơn."],
      ["Hành động song song", "Hai hành động cùng diễn ra tại một khoảng thời gian trong quá khứ có thể cùng dùng quá khứ tiếp diễn, thường kết hợp while."]
    ],
    [["Past Simple", "S + V2/ed · S + did not + V · Did + S + V?"], ["Past Simple – be", "I/he/she/it + was · you/we/they + were"], ["Past Continuous", "S + was/were + V-ing"], ["Kết hợp hai hành động", "While + S + was/were + V-ing, S + V2/ed"]],
    ["yesterday / last week / last year", "... ago / in + năm quá khứ", "at 8 p.m. yesterday", "while / when", "all day yesterday"],
    [["The client called us yesterday.", "Khách hàng đã gọi cho chúng tôi hôm qua."], ["I was reviewing the contract at 9 p.m.", "Tôi đang xem lại hợp đồng lúc 9 giờ tối."], ["While we were having lunch, the alarm rang.", "Trong khi chúng tôi đang ăn trưa thì chuông báo động reo."], ["They were discussing the budget while I was taking notes.", "Họ đang thảo luận ngân sách trong khi tôi ghi chép."]],
    ["Sau did/didn't dùng V nguyên mẫu, không dùng V2.", "Không nhầm was/were: I/he/she/it was; you/we/they were.", "When thường giới thiệu hành động xen vào; while thường đi với hành động kéo dài.", "Chú ý động từ bất quy tắc: go–went, see–saw, take–took."],
    ["Chia động từ ở quá khứ đơn.", "Dùng quá khứ tiếp diễn để mô tả hành động đang diễn ra.", "Phối hợp when và while trong câu phức."],
    [
      q("We _____ the supplier last Monday.", ["contact", "contacted", "were contacting", "have contacted"], 1, "Last Monday là mốc quá khứ đã kết thúc nên dùng past simple: contacted."),
      q("At 10 p.m. yesterday, I _____ for my exam.", ["study", "studied", "was studying", "am studying"], 2, "At 10 p.m. yesterday là thời điểm đang diễn ra trong quá khứ: was studying."),
      q("When the phone _____, she was taking a shower.", ["rings", "rang", "was ringing", "has rung"], 1, "Hành động ngắn xen vào dùng past simple: rang."),
      q("They _____ dinner when the lights went out.", ["had", "were having", "are having", "have had"], 1, "Hành động đang diễn ra khi sự kiện khác xen vào dùng past continuous: were having."),
      q("_____ I was driving, it started to rain.", ["During", "While", "Because", "Until"], 1, "While có thể mở đầu mệnh đề có chủ ngữ và động từ, diễn tả hai hành động trong cùng thời gian."),
      q("_____ you see the new employee yesterday?", ["Did", "Were", "Do", "Have"], 0, "Câu hỏi quá khứ đơn với động từ thường dùng Did + S + V nguyên mẫu."),
      q("My parents _____ in Hanoi in 2010.", ["live", "were living", "have lived", "lives"], 1, "Ngữ cảnh mô tả tình trạng đang diễn ra tại một giai đoạn quá khứ; were living phù hợp."),
      q("While Mark was presenting, his colleague _____ notes.", ["takes", "was taking", "is taking", "has taken"], 1, "Hai hành động song song trong quá khứ: was presenting và was taking.")
    ]),

  chapter(4, "Quá khứ hoàn thành và quá khứ hoàn thành tiếp diễn", "Past Perfect & Past Perfect Continuous", "24–27",
    "Xác định hành động xảy ra trước một hành động quá khứ khác và nhấn mạnh thời gian kéo dài trước mốc đó.",
    [
      ["Past Perfect", "Diễn tả hành động xảy ra trước một thời điểm hoặc hành động khác trong quá khứ. Hành động trước dùng had + PII; hành động sau thường dùng past simple."],
      ["Past Perfect Continuous", "Nhấn mạnh quá trình đã kéo dài liên tục trước một mốc/hành động quá khứ khác."],
      ["Các cách dùng mở rộng", "Past perfect thường xuất hiện trong câu điều kiện loại 3 và câu ước trái với quá khứ."],
      ["Phân biệt kết quả và quá trình", "Nếu nhấn mạnh việc đã hoàn tất/kết quả, ưu tiên past perfect; nếu nhấn mạnh hoạt động kéo dài, dùng past perfect continuous."]
    ],
    [["Past Perfect", "S + had + PII"], ["Past Perfect Continuous", "S + had been + V-ing"], ["Mốc hai hành động", "Earlier action: had + PII · Later action: V2/ed"], ["Điều kiện loại 3", "If + S + had + PII, S + would have + PII"]],
    ["before / after / by the time", "already / just / never (trong ngữ cảnh quá khứ)", "for + khoảng thời gian + before", "when + past simple", "by 2015 / by the time he arrived"],
    [["The train had left before we reached the station.", "Tàu đã rời ga trước khi chúng tôi đến."], ["She had been working for hours when the manager arrived.", "Cô ấy đã làm việc nhiều giờ khi quản lý đến."], ["By the time the meeting started, they had finished the report.", "Khi cuộc họp bắt đầu, họ đã hoàn thành báo cáo."], ["If I had known, I would have called you.", "Nếu tôi đã biết, tôi đã gọi cho bạn."]],
    ["Không dùng had cho cả hai hành động nếu cần phân biệt trước–sau.", "Had là trợ động từ cố định cho mọi chủ ngữ.", "Không dùng been + V-ing nếu câu chỉ nhấn mạnh kết quả đã hoàn tất.", "Trong mệnh đề if loại 3, không dùng would have ở mệnh đề if."],
    ["Xác định thứ tự hai hành động quá khứ.", "Phân biệt past perfect và past perfect continuous.", "Nhận diện past perfect trong điều kiện loại 3 và câu ước quá khứ."],
    [
      q("By the time the guests arrived, we _____ dinner.", ["prepared", "had prepared", "have prepared", "were preparing"], 1, "Việc chuẩn bị xong trước khi khách đến: past perfect had prepared."),
      q("She was tired because she _____ all day.", ["had been traveling", "travels", "has traveled", "will travel"], 0, "Nhấn mạnh quá trình kéo dài trước trạng thái mệt trong quá khứ: had been traveling."),
      q("I _____ the email before my supervisor asked about it.", ["sent", "had sent", "have sent", "was sending"], 1, "Gửi email xảy ra trước lúc supervisor hỏi nên dùng had sent."),
      q("They _____ for two hours when the bus finally came.", ["waited", "had been waiting", "have waited", "are waiting"], 1, "For two hours nhấn mạnh thời lượng trước sự kiện quá khứ: had been waiting."),
      q("If he _____ the instructions, he would not have made the mistake.", ["read", "has read", "had read", "would read"], 2, "Điều kiện loại 3 dùng If + past perfect: had read."),
      q("When I got to the cinema, the movie _____ already _____.", ["has / started", "had / started", "was / start", "did / started"], 1, "Hành động phim bắt đầu trước lúc tôi đến: had already started."),
      q("The road was wet because it _____ all night.", ["had been raining", "rains", "has rained", "will rain"], 0, "Mưa kéo dài trước một mốc quá khứ, nhấn quá trình: had been raining."),
      q("She told me she _____ that restaurant before.", ["never visits", "had never visited", "has never visited", "never visit"], 1, "Trong lời kể quá khứ, trải nghiệm xảy ra trước thời điểm kể dùng past perfect.")
    ]),

  chapter(5, "Tương lai đơn và tương lai tiếp diễn", "Future Simple & Future Continuous", "28–32",
    "Dùng will cho quyết định, dự đoán và lời hứa; dùng will be V-ing cho hành động đang diễn ra ở một thời điểm tương lai.",
    [
      ["Future Simple", "Dùng cho quyết định ngay lúc nói, dự đoán, lời hứa, sự sẵn lòng hoặc đề nghị."],
      ["Future Continuous", "Diễn tả hành động sẽ đang diễn ra tại một thời điểm cụ thể trong tương lai hoặc là hành động nền ở tương lai."],
      ["Be going to", "Dùng cho dự định đã có từ trước hoặc dự đoán có căn cứ hiện tại. Giáo trình đặt dạng này cạnh tương lai đơn/tiếp diễn để phân biệt."],
      ["Mệnh đề thời gian tương lai", "Sau when, before, after, as soon as, until trong mệnh đề thời gian, dùng hiện tại đơn để nói tương lai; không dùng will ở mệnh đề phụ đó."]
    ],
    [["Future Simple", "S + will + V nguyên mẫu"], ["Future Continuous", "S + will be + V-ing"], ["Be going to", "S + am/is/are + going to + V"], ["Câu phủ định & hỏi", "will not (won't) + V · Will + S + V?"]],
    ["tomorrow / next week / soon / someday", "at this time tomorrow", "at 5 p.m. next Friday", "Look at those clouds! (dự đoán có căn cứ)", "as soon as / until / before + hiện tại đơn"],
    [["I will send you the updated schedule.", "Tôi sẽ gửi bạn lịch trình đã cập nhật."], ["At this time tomorrow, we will be flying to Seoul.", "Vào giờ này ngày mai, chúng tôi sẽ đang bay đến Seoul."], ["Look at the dark clouds. It is going to rain.", "Nhìn những đám mây đen kìa. Trời sắp mưa."], ["I'll wait here until you come back.", "Tôi sẽ chờ ở đây cho đến khi bạn quay lại."]],
    ["Sau will dùng động từ nguyên mẫu không to.", "Will be V-ing là tương lai tiếp diễn, không phải will V-ing.", "Phân biệt quyết định tức thời (will) và dự định có sẵn (going to).", "Không đặt will trong mệnh đề thời gian sau as soon as/when/until."],
    ["Chọn đúng dạng tương lai theo ý nghĩa.", "Dùng future continuous với thời điểm tương lai xác định.", "Phân biệt will và be going to."],
    [
      q("I think the new product _____ popular.", ["be", "is", "will be", "will being"], 2, "Dự đoán trong tương lai dùng will + động từ nguyên mẫu: will be."),
      q("At 8 p.m. tomorrow, we _____ the annual report.", ["will review", "will be reviewing", "reviewed", "are reviewed"], 1, "At 8 p.m. tomorrow là thời điểm tương lai; hành động đang diễn ra dùng will be reviewing."),
      q("The phone is ringing. I _____ it.", ["answer", "am answering", "will answer", "answered"], 2, "Quyết định ngay lúc nói thường dùng will."),
      q("They have bought the tickets. They _____ to Da Lat next weekend.", ["will go", "are going to go", "went", "have gone"], 1, "Dự định đã sắp xếp và mua vé trước: be going to."),
      q("Please wait here until the director _____.", ["will arrive", "arrives", "arrived", "is arrive"], 1, "Mệnh đề thời gian với until nói tương lai dùng hiện tại đơn: arrives."),
      q("Don't call at noon. I _____ a meeting then.", ["will have", "will be having", "have", "had"], 1, "Then tại một thời điểm tương lai, hành động đang diễn ra dùng will be having."),
      q("_____ you help me carry these boxes?", ["Do", "Will", "Are", "Have"], 1, "Will you...? là cách đưa ra lời đề nghị/yêu cầu."),
      q("The sky is very dark. It _____ soon.", ["will raining", "is going to rain", "rains", "has rained"], 1, "Dự đoán dựa trên bằng chứng hiện tại (mây đen) dùng be going to.")
    ]),

  chapter(6, "Tương lai hoàn thành và tương lai hoàn thành tiếp diễn", "Future Perfect & Future Perfect Continuous", "33–35",
    "Diễn tả việc sẽ hoàn tất trước một mốc tương lai hoặc sẽ kéo dài liên tục đến mốc đó.",
    [
      ["Future Perfect", "Nhấn mạnh một hành động sẽ hoàn tất trước hoặc tại một thời điểm xác định trong tương lai."],
      ["Future Perfect Continuous", "Nhấn mạnh khoảng thời gian một hành động đã diễn ra liên tục tính đến một mốc tương lai."],
      ["By + mốc tương lai", "By Friday, by the end of the year, by then thường là dấu hiệu của tương lai hoàn thành."],
      ["Phân biệt hai dạng", "Future perfect chú trọng kết quả đã hoàn tất; future perfect continuous chú trọng quá trình/thời lượng (for + khoảng thời gian)."]
    ],
    [["Future Perfect", "S + will have + PII"], ["Future Perfect Continuous", "S + will have been + V-ing"], ["Mốc hoàn tất", "by + time / by the end of + period"], ["Thời lượng", "for + duration + by + future time"]],
    ["by tomorrow / by Friday", "by the end of this month/year", "by the time + hiện tại đơn", "for five years by next June", "how long ... by then"],
    [["By Friday, we will have completed the audit.", "Trước thứ Sáu, chúng tôi sẽ hoàn thành cuộc kiểm toán."], ["By June, she will have been working here for ten years.", "Đến tháng Sáu, cô ấy sẽ làm việc ở đây được mười năm."], ["The guests will have arrived by the time the show starts.", "Khách sẽ đến trước khi chương trình bắt đầu."], ["By noon, I will have written three reports.", "Đến trưa, tôi sẽ viết xong ba báo cáo."]],
    ["Không nhầm will have + PII với will has + PII.", "Sau by the time trong mệnh đề thời gian tương lai, thường dùng hiện tại đơn.", "Dùng continuous khi câu nhấn mạnh thời lượng/quá trình.", "Đừng dùng future perfect continuous với động từ trạng thái như know trong nghĩa thông thường."],
    ["Nhận biết mốc hoàn tất trong tương lai.", "Chọn giữa future perfect và future perfect continuous.", "Dùng đúng by và for."],
    [
      q("By the end of this week, the team _____ the website redesign.", ["finishes", "will have finished", "will be finish", "has finished"], 1, "By the end of this week là mốc tương lai mà công việc sẽ hoàn tất: will have finished."),
      q("By next March, he _____ here for five years.", ["will work", "will have been working", "worked", "has worked"], 1, "For five years nhấn mạnh thời lượng đến mốc tương lai: will have been working."),
      q("The train _____ by the time we reach the station.", ["will have left", "will leaving", "left", "has leave"], 0, "Tàu sẽ rời đi trước khi chúng ta đến ga: future perfect."),
      q("By 2030, the company _____ in this market for 20 years.", ["will have operated", "will have been operating", "operates", "is operating"], 1, "For 20 years nhấn mạnh khoảng thời gian hoạt động liên tục đến năm 2030."),
      q("I _____ the presentation by 4 p.m. tomorrow.", ["will have prepared", "will prepared", "have prepared", "prepare"], 0, "By + thời điểm tương lai dùng future perfect để nhấn mạnh việc hoàn tất."),
      q("By the time you arrive, we _____ dinner.", ["will have had", "will have", "had", "have"], 0, "Bữa tối sẽ hoàn tất trước khi bạn đến; will have had là future perfect."),
      q("Next July, they _____ the bridge for two years.", ["will build", "will have been building", "built", "have built"], 1, "For two years nhấn quá trình kéo dài đến mốc tương lai: will have been building."),
      q("Which form emphasizes a completed result before a future deadline?", ["Future Continuous", "Future Perfect", "Past Perfect", "Present Perfect Continuous"], 1, "Future Perfect (will have + PII) nhấn mạnh kết quả hoàn tất trước mốc tương lai.")
    ]),

  chapter(7, "Bài tổng hợp các thì", "Review of English Tenses", "36–38",
    "Tổng hợp 12 thì thường gặp, tập trung vào mốc thời gian, trạng từ nhận biết và mối quan hệ giữa các hành động.",
    [
      ["Xác định mốc thời gian", "Trước khi chia động từ, hãy tìm mốc thời gian: hiện tại, quá khứ, tương lai hay một mốc so sánh với hành động khác."],
      ["Xác định ý nghĩa", "Phân biệt thói quen, hành động đang diễn ra, kết quả, trải nghiệm và quá trình kéo dài; không chỉ dựa vào một trạng từ đơn lẻ."],
      ["Mốc trước–sau", "Nếu hai hành động đều ở quá khứ hoặc tương lai, xác định hành động nào xảy ra trước/được hoàn tất trước để cân nhắc perfect tense."],
      ["Mệnh đề thời gian", "Trong mệnh đề thời gian tương lai với when, before, after, as soon as, until, dùng hiện tại đơn thay cho will."]
    ],
    [["Habit / fact", "Present Simple: S + V(s/es)"], ["Action in progress", "Continuous: be + V-ing"], ["Past before past", "Past Perfect: had + PII"], ["Completed by future time", "Future Perfect: will have + PII"], ["Duration", "Perfect Continuous: have/has/had/will have + been + V-ing"]],
    ["ago / yesterday / last...", "since / for / so far", "now / at the moment", "by the time / by the end of", "while / when / as soon as"],
    [["She has worked here since 2021.", "Cô ấy làm việc ở đây từ năm 2021 đến nay."], ["I was driving when the message arrived.", "Tôi đang lái xe thì tin nhắn đến."], ["They had left before we arrived.", "Họ đã rời đi trước khi chúng tôi đến."], ["By next year, he will have completed his course.", "Đến năm sau, anh ấy sẽ hoàn thành khóa học."]],
    ["Không chọn thì chỉ dựa trên từ khóa; phải đọc cả ý nghĩa câu.", "Phân biệt mốc quá khứ đã kết thúc với khoảng thời gian còn kéo dài.", "Kiểm tra sự hòa hợp chủ ngữ–động từ và dạng động từ sau trợ động từ.", "Sau did/will/do/does dùng động từ nguyên mẫu."],
    ["Nhận biết và phân biệt các thì đã học.", "Kết hợp nhiều mốc thời gian trong một câu.", "Tránh lỗi hình thức động từ sau trợ động từ."],
    [
      q("Columbus _____ America in 1492.", ["discovers", "has discovered", "discovered", "had discovered"], 2, "In 1492 là mốc quá khứ đã kết thúc: past simple discovered."),
      q("I _____ this book twice so far.", ["read", "have read", "am reading", "had read"], 1, "So far liên hệ khoảng thời gian với hiện tại: present perfect have read."),
      q("When I entered the room, they _____ a meeting.", ["have", "were having", "are having", "had had"], 1, "Họ đang họp tại thời điểm tôi bước vào: past continuous."),
      q("By next December, we _____ the project.", ["complete", "completed", "will have completed", "are completing"], 2, "By + mốc tương lai nhấn mạnh việc hoàn thành trước mốc đó: future perfect."),
      q("She _____ at this company for six years and still enjoys her job.", ["works", "has worked", "worked", "is worked"], 1, "For six years và vẫn còn làm việc ở đây: present perfect."),
      q("While the manager _____, the lights went out.", ["speaks", "was speaking", "has spoken", "is speaking"], 1, "Hành động đang diễn ra trong quá khứ bị gián đoạn: was speaking."),
      q("I will let you know as soon as the decision _____.", ["will be made", "is made", "was made", "has making"], 1, "Mệnh đề thời gian sau as soon as không dùng will; bị động hiện tại đơn: is made."),
      q("By 5 p.m., they _____ for the client for three hours.", ["will have been waiting", "wait", "have waited", "were waiting"], 0, "By 5 p.m. kết hợp for three hours nhấn thời lượng đến tương lai: future perfect continuous.")
    ]),

  chapter(8, "Các dạng thức của động từ: To V, V và V-ing", "Verb Patterns: To-infinitive, Bare Infinitive & Gerund", "39–44",
    "Chọn đúng dạng động từ theo động từ đứng trước, giới từ, cấu trúc với tân ngữ và ý nghĩa của câu.",
    [
      ["Gerund – V-ing", "V-ing có thể làm chủ ngữ, tân ngữ của một số động từ, tân ngữ sau giới từ hoặc bổ ngữ. Ví dụ: Reading is useful; interested in learning."],
      ["To-infinitive – to V", "Một số động từ thường theo sau bởi to V như agree, decide, hope, plan, promise, refuse, expect, offer, manage."],
      ["Bare infinitive – V nguyên mẫu", "Sau modal verbs (can, must, should...), do/does/did và một số cấu trúc như make/let + object, dùng động từ nguyên mẫu không to."],
      ["Verb + object + to V", "Một số động từ như advise, allow, encourage, force, invite, remind, tell, want theo sau bởi tân ngữ + to V."],
      ["Đổi nghĩa theo dạng", "Một số động từ có thể đi với cả to V và V-ing nhưng thay đổi nghĩa, ví dụ stop, remember, forget, try, regret."]
    ],
    [["V-ing sau giới từ", "preposition + V-ing"], ["Một số động từ + V-ing", "enjoy / avoid / mind / finish / consider / suggest + V-ing"], ["Một số động từ + to V", "agree / decide / hope / plan / promise / refuse + to V"], ["Object + to V", "advise / allow / encourage / remind / tell + object + to V"], ["Modal + V", "can / should / must / may + V nguyên mẫu"]],
    ["look forward to / be interested in + V-ing", "avoid / enjoy / finish / mind + V-ing", "decide / plan / hope / agree + to V", "make/let + object + V", "stop/remember/forget/try + V-ing hoặc to V"],
    [["They decided to postpone the meeting.", "Họ quyết định hoãn cuộc họp."], ["She is interested in learning Japanese.", "Cô ấy quan tâm đến việc học tiếng Nhật."], ["The supervisor encouraged us to ask questions.", "Người giám sát khuyến khích chúng tôi đặt câu hỏi."], ["Please let me know the result.", "Vui lòng cho tôi biết kết quả."]],
    ["Sau giới từ dùng V-ing, kể cả to khi to là giới từ (look forward to meeting).", "Phân biệt to trong to-infinitive và to là giới từ.", "Sau modal verbs không thêm to.", "Stop doing = dừng việc đang làm; stop to do = dừng lại để làm việc khác."],
    ["Nhận diện dạng động từ theo cấu trúc.", "Phân biệt gerund, to-infinitive và bare infinitive.", "Hiểu sự thay đổi nghĩa của một số verb patterns."],
    [
      q("The manager agreed _____ the proposal.", ["review", "reviewing", "to review", "reviewed"], 2, "Agree thường đi với to-infinitive: agree to review."),
      q("She avoids _____ late for appointments.", ["arrive", "to arrive", "arriving", "arrived"], 2, "Avoid theo sau bởi gerund V-ing: avoids arriving."),
      q("We look forward to _____ from you.", ["hear", "hearing", "to hear", "heard"], 1, "To trong look forward to là giới từ nên theo sau là V-ing: hearing."),
      q("The teacher encouraged the students _____ more questions.", ["ask", "asking", "to ask", "asked"], 2, "Encourage + object + to V: encouraged the students to ask."),
      q("You must _____ your ID card at reception.", ["show", "to show", "showing", "showed"], 0, "Sau modal must dùng động từ nguyên mẫu không to: show."),
      q("Please let him _____ the instructions first.", ["reads", "to read", "read", "reading"], 2, "Cấu trúc let + object + bare infinitive: let him read."),
      q("He stopped _____ a phone call before entering the meeting.", ["make", "to make", "making", "made"], 1, "Stop to do something = dừng việc khác lại để thực hiện hành động này."),
      q("I remember _____ the key on the desk, so it should be there.", ["to leave", "leave", "leaving", "left"], 2, "Remember doing diễn tả nhớ đã làm việc gì trong quá khứ: remember leaving.")
    ]),

  chapter(9, "Động từ khuyết thiếu", "Modal Verbs", "45–54",
    "Sử dụng can, could, may, might, must, should, will, would, ought to, need và used to đúng sắc thái.",
    [
      ["Đặc điểm chung", "Modal verb thường đứng trước động từ nguyên mẫu không to, không thêm -s theo ngôi và tự tạo câu hỏi/phủ định mà không cần do."],
      ["Khả năng và sự cho phép", "Can diễn tả khả năng hiện tại hoặc sự cho phép; could có thể diễn tả khả năng quá khứ hoặc lời yêu cầu lịch sự hơn."],
      ["Khả năng có thể xảy ra", "May/might diễn tả khả năng; mức độ chắc chắn thường thấp hơn must trong suy luận."],
      ["Bắt buộc và lời khuyên", "Must/have to diễn tả sự bắt buộc; mustn't là cấm đoán, don't have to/needn't là không cần thiết. Should/ought to diễn tả lời khuyên."],
      ["Dare và need", "Dare có nghĩa là dám và có thể dùng như động từ khuyết thiếu hoặc động từ thường. Need có thể là động từ thường hoặc khuyết thiếu; needn't thường diễn tả không cần thiết và dạng khuyết thiếu này chủ yếu dùng trong câu phủ định/nghi vấn."],
      ["Thói quen quá khứ", "Used to + V diễn tả thói quen/trạng thái từng tồn tại trong quá khứ nhưng hiện nay không còn. Be used to + V-ing nghĩa là quen với việc gì."]
    ],
    [["Modal cơ bản", "S + can/could/may/might/must/should/will/would + V"], ["Modal perfect", "modal + have + PII (must have done / might have been...)"], ["Have to", "S + have/has to + V · don't/doesn't have to + V"], ["Used to", "used to + V · be/get used to + N/V-ing"]],
    ["can / could: ability, permission, polite request", "may / might: possibility, permission", "must / have to: obligation", "mustn't: prohibition; needn't: no necessity", "should / ought to: advice", "used to: past habit"],
    [["You should check the figures before submitting the report.", "Bạn nên kiểm tra số liệu trước khi nộp báo cáo."], ["Employees must wear their identification cards.", "Nhân viên phải đeo thẻ nhận diện."], ["It might rain this afternoon.", "Chiều nay có thể trời sẽ mưa."], ["I used to work night shifts, but I don't anymore.", "Trước đây tôi từng làm ca đêm, nhưng bây giờ không còn."]],
    ["Mustn't không có nghĩa là không cần; nó có nghĩa là bị cấm.", "Don't have to và needn't diễn tả không bắt buộc.", "Sau modal dùng V nguyên mẫu không to, ngoại trừ ought to và have to.", "Used to + V khác be used to + V-ing."],
    ["Diễn tả khả năng, sự cho phép, nghĩa vụ và lời khuyên.", "Phân biệt cấm đoán với không cần thiết.", "Dùng used to và be used to chính xác."],
    [
      q("You _____ submit the form before Friday; it is compulsory.", ["might", "must", "could", "would"], 1, "It is compulsory diễn tả nghĩa vụ bắt buộc: must."),
      q("You _____ bring food. Lunch will be provided.", ["mustn't", "don't have to", "can't", "shouldn't"], 1, "Không cần mang đồ ăn vì đã có bữa trưa: don't have to."),
      q("_____ you please send me the updated file?", ["Could", "Must", "Might", "Need"], 0, "Could you...? là lời yêu cầu lịch sự."),
      q("The lights are off. They _____ have left the office.", ["must", "should", "can", "need"], 0, "Must have + PII dùng để suy luận khá chắc về một việc đã xảy ra."),
      q("Visitors _____ enter the laboratory without permission.", ["don't have to", "mustn't", "might not", "wouldn't"], 1, "Mustn't diễn tả lệnh cấm."),
      q("My father _____ walk to work, but now he drives.", ["is used to", "used to", "uses to", "was use to"], 1, "Used to + V diễn tả thói quen trong quá khứ nay đã thay đổi."),
      q("She is used to _____ under pressure.", ["work", "worked", "working", "to work"], 2, "Be used to nghĩa là quen với; to là giới từ nên dùng V-ing."),
      q("You _____ see a doctor if the pain continues.", ["should", "mustn't", "can't", "wouldn't"], 0, "Should diễn tả lời khuyên." )
    ]),

  chapter(10, "Danh từ", "Nouns", "55–60",
    "Nhận diện danh từ, chức năng trong câu, danh từ đếm được/không đếm được và các hình thức số nhiều.",
    [
      ["Chức năng của danh từ", "Danh từ có thể làm chủ ngữ, tân ngữ trực tiếp/gián tiếp, bổ ngữ cho chủ ngữ hoặc bổ ngữ cho tân ngữ."],
      ["Các nhóm danh từ", "Danh từ chung gọi tên người/vật/nơi chốn; danh từ riêng là tên riêng; danh từ trừu tượng chỉ ý tưởng/phẩm chất; danh từ tập hợp chỉ một nhóm."],
      ["Countable nouns", "Danh từ đếm được có dạng số ít/số nhiều; số ít có thể đi với a/an, còn số nhiều thường thêm -s/-es hoặc biến đổi bất quy tắc."],
      ["Uncountable nouns", "Danh từ không đếm được thường không có dạng số nhiều, không dùng trực tiếp với a/an. Có thể dùng a piece of, a glass of, an amount of để định lượng."],
      ["Quantifiers", "Many/few/fewer thường đi với danh từ đếm được; much/little/less thường đi với danh từ không đếm được; a lot of dùng được với cả hai."]
    ],
    [["Số nhiều thông thường", "noun + -s / -es · city → cities · box → boxes"], ["Bất quy tắc", "person → people · child → children · foot → feet · mouse → mice"], ["Danh từ không đếm được", "information / equipment / advice / furniture / homework"], ["Định lượng", "many/few + countable · much/little + uncountable · a piece of + noun"]],
    ["many / a few / fewer + danh từ đếm được", "much / a little / less + danh từ không đếm được", "information / advice / equipment / furniture", "people / children / feet / mice", "team / family / committee (danh từ tập hợp)"],
    [["The information is available on our website.", "Thông tin có sẵn trên website của chúng tôi."], ["Several employees attended the training session.", "Một vài nhân viên đã tham dự buổi đào tạo."], ["We need a piece of advice before making a decision.", "Chúng tôi cần một lời khuyên trước khi đưa ra quyết định."], ["The team is working on a new proposal.", "Cả đội đang làm việc trên một đề xuất mới."]],
    ["Information, advice, equipment và furniture thường không thêm -s.", "Không dùng many với danh từ không đếm được hoặc much với danh từ đếm được số nhiều.", "Team/family có thể chia số ít khi xem là một đơn vị.", "Advertisement là danh từ đếm được; advertising thường là không đếm được."],
    ["Phân loại danh từ theo chức năng và ý nghĩa.", "Phân biệt danh từ đếm được và không đếm được.", "Dùng lượng từ và dạng số nhiều đúng."],
    [
      q("The company needs more _____ before making a decision.", ["informations", "information", "an information", "many information"], 1, "Information là danh từ không đếm được; không thêm -s và không dùng a/an."),
      q("How _____ employees attended the seminar?", ["much", "many", "little", "less"], 1, "Employees là danh từ đếm được số nhiều nên dùng many."),
      q("We bought three _____ of equipment for the new office.", ["piece", "pieces", "pieceses", "piece's"], 1, "Piece là danh từ đếm được; three pieces of equipment."),
      q("Several _____ are waiting outside the office.", ["child", "childs", "children", "childrens"], 2, "Dạng số nhiều bất quy tắc của child là children."),
      q("There is very _____ time left before the deadline.", ["few", "many", "little", "fewer"], 2, "Time trong nghĩa thời gian là không đếm được; dùng little."),
      q("The _____ is meeting this afternoon to discuss the budget.", ["committee", "committees are", "committee members are", "committee have"], 0, "Committee được xem như một tập thể hoạt động như đơn vị, dùng động từ số ít is."),
      q("Please give me _____ advice about the interview.", ["a", "an", "some", "many"], 2, "Advice là không đếm được; some advice là cách dùng phù hợp."),
      q("The two _____ have different designs.", ["box", "boxs", "boxes", "boxies"], 2, "Danh từ kết thúc bằng -x thường thêm -es: boxes.")
    ]),

  chapter(11, "Mạo từ", "Articles: A, An, The & Zero Article", "61–67",
    "Phân biệt a/an, the và trường hợp không dùng mạo từ; chú ý danh từ đếm được số ít và tên riêng.",
    [
      ["A và an", "Dùng với danh từ đếm được số ít khi nhắc đến một đối tượng chưa xác định hoặc lần đầu xuất hiện. Chọn a/an theo âm đầu, không chỉ theo chữ cái."],
      ["The", "Dùng khi người nghe đã biết đối tượng, khi đối tượng là duy nhất trong ngữ cảnh, đã được nhắc trước đó hoặc được xác định bởi cụm bổ nghĩa."],
      ["Zero article", "Không dùng mạo từ trước danh từ số nhiều/không đếm được khi nói chung, trước phần lớn tên riêng, môn thể thao, bữa ăn hoặc ngôn ngữ khi dùng theo nghĩa khái quát."],
      ["Một số nhóm đặc biệt", "Thường dùng the với sông, biển, đại dương, dãy núi, quần đảo, tên quốc gia có nhiều từ và nhạc cụ trong cách nói chung; thường không dùng the trước tên thành phố, quốc gia một từ, hồ đơn và núi đơn."],
      ["Địa điểm theo mục đích", "School, hospital, prison, bed... có thể không có the khi nói tới mục đích sử dụng chính; dùng the khi nhắc tới tòa nhà/địa điểm cụ thể."]
    ],
    [["A + âm phụ âm", "a book · a university (âm /juː/)"], ["An + âm nguyên âm", "an apple · an hour (h câm)"], ["The + đối tượng xác định", "the report you sent · the sun · the first chapter"], ["Zero article", "Ø information · Ø breakfast · Ø Vietnam · Ø mathematics"]],
    ["a/an: lần đầu nhắc đến, một đối tượng chưa xác định", "the: đã xác định, duy nhất hoặc đã nhắc trước", "a/an dựa vào âm đầu: an MBA, a European", "the + superlative / ordinal", "Ø trước meals, sports, languages khi dùng chung"],
    [["She is an engineer at a software company.", "Cô ấy là một kỹ sư ở một công ty phần mềm."], ["I received a package. The package was damaged.", "Tôi nhận được một gói hàng. Gói hàng đó bị hỏng."], ["The Nile is one of the longest rivers in the world.", "Sông Nile là một trong những con sông dài nhất thế giới."], ["We usually have breakfast at 7 a.m.", "Chúng tôi thường ăn sáng lúc 7 giờ."]],
    ["A university dùng a vì âm đầu là /juː/, không phải an.", "An hour dùng an vì h câm.", "Danh từ số ít đếm được thường cần từ hạn định; tránh viết danh từ trần.", "Phân biệt go to school (đi học) với go to the school (đến tòa nhà trường)."],
    ["Chọn a/an theo âm đầu.", "Xác định khi nào danh từ đã xác định để dùng the.", "Nhận biết các trường hợp zero article phổ biến."],
    [
      q("She has _____ appointment with the manager at 10 a.m.", ["a", "an", "the", "Ø"], 1, "Appointment bắt đầu bằng âm nguyên âm /ə/, dùng an."),
      q("I bought a laptop yesterday. _____ laptop is already having problems.", ["A", "An", "The", "Ø"], 2, "Laptop đã được nhắc lần đầu và nay đã xác định, dùng the."),
      q("He is _____ university student.", ["a", "an", "the", "Ø"], 0, "University bắt đầu bằng âm /juː/ như phụ âm /y/, nên dùng a."),
      q("_____ Pacific Ocean is the largest ocean on Earth.", ["A", "An", "The", "Ø"], 2, "Tên đại dương thường đi với the."),
      q("My children go to _____ school by bus every morning.", ["a", "an", "the", "Ø"], 3, "Go to school diễn tả đi học với mục đích chính, thường không dùng the."),
      q("We usually have _____ lunch at noon.", ["a", "an", "the", "Ø"], 3, "Tên bữa ăn nói chung thường không dùng mạo từ."),
      q("This is _____ most useful guide in the library.", ["a", "an", "the", "Ø"], 2, "Trước tính từ so sánh nhất thường dùng the."),
      q("She moved to _____ Netherlands last year.", ["a", "an", "the", "Ø"], 2, "Tên quốc gia dạng số nhiều/nhóm đảo hoặc có cấu trúc đặc biệt như the Netherlands dùng the.")
    ]),

  chapter(12, "Đại từ", "Pronouns", "68–73",
    "Sử dụng đại từ nhân xưng, sở hữu, phản thân, chỉ định, bất định, quan hệ và nghi vấn đúng chức năng.",
    [
      ["Personal pronouns", "Đại từ chủ ngữ: I, you, he, she, it, we, they. Đại từ tân ngữ: me, you, him, her, it, us, them."],
      ["Possessive adjectives và pronouns", "Tính từ sở hữu đứng trước danh từ (my book); đại từ sở hữu thay cả cụm danh từ (the book is mine)."],
      ["Reflexive pronouns", "Myself, yourself, himself... dùng khi chủ ngữ và tân ngữ cùng chỉ một người/vật hoặc để nhấn mạnh chủ thể."],
      ["Indefinite & demonstrative", "Someone, anything, everyone... là đại từ bất định. This/that dùng cho số ít, these/those dùng cho số nhiều."],
      ["Relative & interrogative", "Who/whom/which/that/whose có thể nối mệnh đề quan hệ; who/whom/whose/what/which cũng dùng trong câu hỏi tùy vai trò."]
    ],
    [["Chủ ngữ", "I / you / he / she / it / we / they + verb"], ["Tân ngữ", "verb/preposition + me / him / her / us / them"], ["Tính từ sở hữu", "my / your / his / her / its / our / their + noun"], ["Đại từ sở hữu", "mine / yours / his / hers / ours / theirs (không có noun sau)"], ["Phản thân", "myself / yourself / himself / herself / itself / ourselves / yourselves / themselves"]],
    ["I/me, he/him, she/her", "my/mine, your/yours, their/theirs", "by myself / enjoy themselves", "everyone / someone / nothing", "this/that (số ít), these/those (số nhiều)"],
    [["The director asked me to contact her.", "Giám đốc yêu cầu tôi liên hệ với cô ấy."], ["This is our office; that one is theirs.", "Đây là văn phòng của chúng tôi; văn phòng kia là của họ."], ["The children prepared the presentation themselves.", "Bọn trẻ tự chuẩn bị bài thuyết trình."], ["The employee whose ID card is missing should report to HR.", "Nhân viên có thẻ ID bị mất nên báo với nhân sự."]],
    ["Sau động từ/giới từ cần đại từ tân ngữ.", "My/your/their phải có danh từ theo sau; mine/yours/theirs đứng độc lập.", "Everyone/everybody thường được xem là số ít trong hòa hợp động từ.", "Whose chỉ sở hữu; whom thường giữ vai trò tân ngữ."],
    ["Chọn đúng đại từ theo vị trí trong câu.", "Phân biệt tính từ sở hữu với đại từ sở hữu.", "Dùng đại từ phản thân và quan hệ phù hợp."],
    [
      q("The manager invited Sarah and _____ to the meeting.", ["I", "me", "my", "mine"], 1, "Sau động từ invited cần tân ngữ: me."),
      q("This is not your report. It is _____.", ["my", "me", "mine", "I"], 2, "Sau is không có danh từ theo sau nên dùng đại từ sở hữu mine."),
      q("The employees introduced _____ to the new director.", ["them", "their", "themselves", "they"], 2, "Chủ thể và đối tượng giới thiệu là cùng nhóm người: themselves."),
      q("Mr. Brown, _____ office is on the second floor, is our new supervisor.", ["who", "whom", "whose", "which"], 2, "Whose + noun biểu thị sở hữu: whose office."),
      q("_____ of these two files is the latest version?", ["Which", "Who", "Whom", "Where"], 0, "Which dùng để hỏi lựa chọn giữa các đối tượng."),
      q("Please give the documents to _____.", ["they", "their", "them", "theirs"], 2, "Sau giới từ to cần đại từ tân ngữ: them."),
      q("_____ is responsible for locking the office?", ["Whom", "Who", "Whose", "Which one of"], 1, "Who làm chủ ngữ cho động từ is responsible."),
      q("I have two tickets. You can take _____.", ["either", "every", "each other", "another one of"], 0, "Either có nghĩa là một trong hai; phù hợp khi có hai lựa chọn.")
    ]),

  chapter(13, "Các loại câu hỏi", "Question Forms", "74–79",
    "Tạo câu hỏi Yes/No, Wh-question, câu hỏi phức và câu hỏi đuôi đúng trật tự từ.",
    [
      ["Yes/No questions", "Đưa trợ động từ hoặc be lên trước chủ ngữ. Nếu câu hiện tại/quá khứ đơn không có trợ động từ, dùng do/does/did."],
      ["Wh-questions", "Who/what có thể hỏi chủ ngữ; whom/what hỏi tân ngữ; when/where/why/how hỏi thời gian, nơi chốn, lý do hoặc cách thức."],
      ["Embedded questions", "Trong câu hỏi gián tiếp/phức, mệnh đề sau từ nghi vấn dùng trật tự câu trần thuật: question word + subject + verb."],
      ["Tag questions", "Mệnh đề chính khẳng định thường có đuôi phủ định; mệnh đề chính phủ định thường có đuôi khẳng định. Đuôi dùng trợ động từ phù hợp và đại từ chủ ngữ."],
      ["Chủ ngữ giả", "Với there is/are và it is, phần đuôi thường lặp lại there hoặc it tương ứng."]
    ],
    [["Yes/No", "Auxiliary / Be + S + V...?"], ["Wh-object", "Wh-word + do/does/did + S + V...?"], ["Embedded", "Do you know + wh-word + S + V...?"], ["Tag", "S + clause, auxiliary + (not) + pronoun?"]],
    ["Do/Does/Did đứng trước chủ ngữ", "What / Where / When / Why / How", "Do you know where... (không đảo ở mệnh đề phụ)", "isn't he? / don't they? / haven't you?", "There is..., isn't there?"],
    [["Where does the conference take place?", "Hội nghị diễn ra ở đâu?"], ["Could you tell me when the office closes?", "Bạn có thể cho tôi biết văn phòng đóng cửa lúc nào không?"], ["She has finished the report, hasn't she?", "Cô ấy đã hoàn thành báo cáo rồi, phải không?"], ["Who approved the budget?", "Ai đã phê duyệt ngân sách?"]],
    ["Sau did dùng V nguyên mẫu.", "Trong embedded question không đảo chủ ngữ và động từ ở mệnh đề phụ.", "Who làm chủ ngữ không cần do/does/did: Who called?", "Đuôi câu phải phù hợp về thì, trợ động từ, chủ ngữ và dấu phủ định."],
    ["Tạo câu hỏi đúng trật tự.", "Phân biệt câu hỏi chủ ngữ và tân ngữ.", "Dùng embedded questions và tag questions."],
    [
      q("_____ did you send the invoice to?", ["Who", "Whom", "Whose", "Which one"], 1, "Hỏi tân ngữ của giới từ/động từ trong văn viết trang trọng có thể dùng whom."),
      q("_____ the company offer remote work?", ["Do", "Does", "Is", "Has"], 1, "The company là chủ ngữ số ít hiện tại đơn: Does + S + V."),
      q("Do you know where the training room _____?", ["is", "is it", "does it", "it is located?"], 0, "Embedded question dùng trật tự chủ ngữ + động từ: where the training room is."),
      q("The meeting starts at nine, _____?", ["does it", "doesn't it", "isn't it", "didn't it"], 1, "Mệnh đề hiện tại đơn khẳng định với starts → đuôi phủ định doesn't it."),
      q("Who _____ the new policy?", ["did approve", "approved", "does approved", "was approve"], 1, "Who hỏi chủ ngữ nên không cần trợ động từ do/did: Who approved...?"),
      q("Could you tell me how much the service _____?", ["costs", "does it cost", "cost", "is cost"], 0, "Embedded question: how much the service costs, không đảo trợ động từ."),
      q("They haven't received the package, _____?", ["haven't they", "have they", "do they", "did they"], 1, "Mệnh đề chính phủ định haven't received → đuôi khẳng định have they."),
      q("There are two printers in the room, _____?", ["are they", "aren't there", "isn't there", "do there"], 1, "Với there are, câu hỏi đuôi dùng are/aren't there." )
    ]),

  chapter(14, "Tính từ và trạng từ", "Adjectives & Adverbs", "80–85",
    "Nhận diện từ loại, xác định vị trí bổ nghĩa và phân biệt tính từ với trạng từ trong câu TOEIC.",
    [
      ["Adjectives", "Tính từ bổ nghĩa cho danh từ/đại từ hoặc đứng sau linking verbs như be, seem, become, look, feel, sound."],
      ["Adverbs", "Trạng từ bổ nghĩa cho động từ, tính từ hoặc trạng từ khác; có thể biểu thị cách thức, tần suất, thời gian, nơi chốn, mức độ hoặc quan điểm."],
      ["Dạng -ly", "Nhiều trạng từ được tạo bằng cách thêm -ly vào tính từ (careful → carefully), nhưng có ngoại lệ như good → well, fast → fast, hard → hard."],
      ["Vị trí", "Tính từ thường đứng trước danh từ; trạng từ cách thức thường bổ nghĩa cho động từ. Sau linking verb thường dùng tính từ để mô tả chủ ngữ."],
      ["Trật tự tính từ", "Khi có nhiều tính từ, thứ tự thường là opinion → size → age → shape → color → origin → material → purpose → noun."]
    ],
    [["Adjective + noun", "a careful employee · an important document"], ["Linking verb + adjective", "The proposal seems reasonable."], ["Verb + adverb", "She responded quickly."], ["Adverb + adjective/adverb", "extremely useful · very carefully"]],
    ["-ly: carefully / slowly / efficiently", "good → well; fast → fast; hard → hard", "be / seem / become / feel + adjective", "very / extremely / quite + adjective or adverb", "-ed thường mô tả cảm xúc; -ing mô tả tính chất gây cảm xúc"],
    [["The new software is extremely useful.", "Phần mềm mới cực kỳ hữu ích."], ["The assistant handled the request efficiently.", "Trợ lý đã xử lý yêu cầu một cách hiệu quả."], ["The customer seemed unhappy with the service.", "Khách hàng có vẻ không hài lòng với dịch vụ."], ["This is a beautifully designed office.", "Đây là một văn phòng được thiết kế đẹp mắt."]],
    ["Sau linking verbs thường dùng adjective, không dùng adverb.", "Good là tính từ; well thường là trạng từ hoặc tính từ chỉ sức khỏe.", "Hard và hardly khác nghĩa: chăm chỉ/mạnh vs hầu như không.", "Không phải mọi từ kết thúc bằng -ly đều là trạng từ: friendly, lovely là tính từ."],
    ["Phân biệt adjective và adverb.", "Xác định vị trí phù hợp trong cụm từ và câu.", "Nhận biết các dạng bất quy tắc."],
    [
      q("The new receptionist speaks English very _____.", ["fluent", "fluently", "fluency", "more fluent"], 1, "Bổ nghĩa cho động từ speaks cần trạng từ fluently."),
      q("The instructions are very _____.", ["clearly", "clear", "clarity", "clearness"], 1, "Sau linking verb are cần tính từ clear mô tả instructions."),
      q("The technician completed the repair _____.", ["successful", "success", "successfully", "succeed"], 2, "Bổ nghĩa cho hành động completed cần trạng từ successfully."),
      q("The soup tastes _____.", ["delicious", "deliciously", "delight", "more deliciously"], 0, "Taste là linking verb trong câu này; dùng tính từ delicious."),
      q("She is a _____ qualified candidate.", ["high", "highly", "height", "higher"], 1, "Highly là trạng từ bổ nghĩa cho qualified."),
      q("He works _____, even during busy periods.", ["hard", "hardly", "hardness", "harderly"], 0, "Hard là trạng từ nghĩa là chăm chỉ; hardly nghĩa là hầu như không."),
      q("We received a _____ designed brochure.", ["beauty", "beautiful", "beautifully", "beautify"], 2, "Beautifully là trạng từ bổ nghĩa cho designed."),
      q("The report looks _____. Please check the figures again.", ["strange", "strangely", "strangerly", "strangeness"], 0, "Look là linking verb mang nghĩa có vẻ; dùng tính từ strange.")
    ]),

  chapter(15, "So sánh", "Comparisons", "86–94",
    "Dùng so sánh bằng, hơn, nhất, càng...càng và so sánh số lượng với danh từ đếm được/không đếm được.",
    [
      ["So sánh bằng", "Dùng as + adjective/adverb + as. Dạng phủ định có thể dùng not as...as hoặc not so...as."],
      ["So sánh hơn", "Tính từ/trạng từ ngắn thường thêm -er; dạng dài dùng more/less + adjective/adverb + than."],
      ["So sánh nhất", "Tính từ/trạng từ ngắn thường dùng the + -est; dạng dài dùng the most/the least. Cần lưu ý dạng bất quy tắc."],
      ["So sánh số lượng", "More dùng cho cả danh từ đếm được và không đếm được; fewer dùng với danh từ đếm được; less dùng với danh từ không đếm được."],
      ["Dạng đặc biệt", "The more..., the better... diễn tả càng...càng...; so sánh bội số dùng twice/three times as...as."]
    ],
    [["Equality", "as + adj/adv + as"], ["Comparative", "adj/adv-er + than · more/less + adj/adv + than"], ["Superlative", "the + adj-est · the most/the least + adj"], ["Quantity", "more/fewer + countable noun · more/less + uncountable noun"], ["Double comparison", "The + comparative..., the + comparative..."]],
    ["as...as / not so...as", "-er than / more...than / less...than", "the most / the least / the best", "fewer + books; less + time", "the more..., the more..."],
    [["This model is more reliable than the previous one.", "Mẫu này đáng tin cậy hơn mẫu trước."], ["Our office is as spacious as theirs.", "Văn phòng của chúng tôi rộng bằng văn phòng của họ."], ["February has fewer days than March.", "Tháng Hai có ít ngày hơn tháng Ba."], ["The more you practice, the more confident you become.", "Bạn càng luyện tập, bạn càng tự tin."]],
    ["Không dùng more với dạng so sánh -er (more faster sai).", "The thường đứng trước so sánh nhất.", "Fewer đi với danh từ đếm được; less đi với danh từ không đếm được.", "Good/bad/far/much/many có dạng so sánh bất quy tắc."],
    ["Chọn đúng dạng so sánh theo số âm tiết.", "Phân biệt less, fewer và more.", "Dùng cấu trúc so sánh nhất và càng...càng..."],
    [
      q("This route is _____ than the one we used yesterday.", ["short", "shorter", "more short", "shortest"], 1, "Short là tính từ ngắn; so sánh hơn thêm -er: shorter."),
      q("The new system is _____ efficient than the old one.", ["much", "most", "more", "many"], 2, "Efficient là tính từ dài; so sánh hơn dùng more efficient."),
      q("This is _____ expensive option available.", ["the least", "less", "least", "the less"], 0, "So sánh nhất của mức độ ít dùng the least + adjective."),
      q("We have _____ time this week than last week.", ["fewer", "less", "few", "many"], 1, "Time không đếm được nên dùng less."),
      q("The _____ you read, the faster your vocabulary grows.", ["more", "most", "much", "many"], 0, "Cấu trúc the more..., the faster... diễn tả càng...càng..."),
      q("Her presentation was as clear _____ the manager's.", ["than", "like", "as", "so"], 2, "So sánh bằng dùng as + adjective + as."),
      q("This is the _____ solution we have considered.", ["good", "better", "best", "well"], 2, "Good có so sánh nhất bất quy tắc là the best."),
      q("The factory produced _____ defective items this month.", ["less", "fewer", "little", "least"], 1, "Items là danh từ đếm được số nhiều nên dùng fewer.")
    ]),

  chapter(16, "Giới từ", "Prepositions", "95–101",
    "Nắm cách dùng giới từ chỉ thời gian, địa điểm, lý do và các cụm từ cố định đi với giới từ.",
    [
      ["Vai trò của giới từ", "Giới từ thể hiện quan hệ giữa danh từ/đại từ/cụm từ với thành phần khác trong câu. Tân ngữ sau giới từ thường là danh từ, đại từ hoặc V-ing."],
      ["Giới từ thời gian", "At thường đi với thời điểm cụ thể; on đi với ngày/ngày tháng; in đi với tháng, năm, mùa hoặc khoảng thời gian dài."],
      ["Giới từ địa điểm", "At nhấn vị trí/điểm; in nhấn bên trong khu vực; on nhấn bề mặt. Cần học cả các cách kết hợp cố định."],
      ["Giới từ theo sau từ khác", "Nhiều động từ/tính từ/danh từ kết hợp cố định với giới từ: depend on, interested in, responsible for, apply for, agree with."],
      ["Giới từ + V-ing", "Sau giới từ, nếu dùng động từ thì thường chuyển thành V-ing: interested in learning, before leaving, without asking."]
    ],
    [["Time", "at + giờ · on + ngày · in + tháng/năm/mùa"], ["Duration / deadline", "for + khoảng thời gian · since + mốc · by + hạn chót · until + điểm kết thúc"], ["Place", "at + điểm · in + không gian/khu vực · on + bề mặt"], ["Preposition + V-ing", "interested in working · before leaving · without asking"]],
    ["at 8:30 / on Monday / in July", "in 2025 / in the morning", "for two hours / since 2020", "depend on / look for / apply for", "interested in / responsible for / good at"],
    [["The conference will be held on Friday.", "Hội nghị sẽ được tổ chức vào thứ Sáu."], ["She has worked here since 2020.", "Cô ấy làm việc ở đây từ năm 2020."], ["All applications must arrive by June 15.", "Tất cả hồ sơ phải đến trước hoặc đúng ngày 15 tháng Sáu."], ["The team is responsible for maintaining the database.", "Nhóm chịu trách nhiệm duy trì cơ sở dữ liệu."]],
    ["By thường là hạn chót (không muộn hơn); until là kéo dài đến thời điểm đó.", "Since + mốc; for + khoảng thời gian.", "Sau giới từ dùng đại từ tân ngữ hoặc V-ing.", "Không dịch máy móc từng giới từ từ tiếng Việt; hãy học theo collocation."],
    ["Dùng đúng at/on/in cho thời gian và nơi chốn.", "Phân biệt by, until, since và for.", "Ghi nhớ các cụm từ cố định đi với giới từ."],
    [
      q("The workshop begins _____ 9:00 a.m.", ["in", "on", "at", "by"], 2, "At đi với giờ cụ thể: at 9:00 a.m."),
      q("The annual report is due _____ Friday.", ["at", "on", "in", "for"], 1, "On đi với ngày trong tuần: on Friday."),
      q("She has been a project manager _____ 2021.", ["for", "since", "during", "by"], 1, "Since đi với mốc bắt đầu: since 2021."),
      q("Please submit the application _____ the end of the month.", ["until", "by", "since", "during"], 1, "By the end of the month là hạn chót cần hoàn thành."),
      q("Our success depends _____ teamwork.", ["in", "at", "on", "for"], 2, "Cụm cố định: depend on."),
      q("She is interested _____ learning data analysis.", ["on", "at", "in", "for"], 2, "Cụm interested in + V-ing."),
      q("He left the room without _____ goodbye.", ["say", "to say", "saying", "said"], 2, "Sau giới từ without dùng V-ing: saying."),
      q("The documents are _____ the top shelf.", ["in", "at", "on", "by"], 2, "On dùng cho bề mặt/kệ: on the top shelf.")
    ]),

  chapter(17, "Bị động", "Passive Voice", "102–107",
    "Chuyển trọng tâm từ người thực hiện hành động sang đối tượng chịu tác động; giữ đúng thì và dạng động từ.",
    [
      ["Khi nào dùng bị động", "Dùng khi muốn nhấn mạnh người/vật nhận tác động, khi người thực hiện không rõ/không quan trọng hoặc khi văn phong báo cáo cần tập trung vào kết quả."],
      ["Điều kiện chuyển đổi", "Câu chủ động thường cần có tân ngữ và ngoại động từ. Tân ngữ của câu chủ động trở thành chủ ngữ của câu bị động."],
      ["Cấu trúc cơ bản", "Động từ bị động gồm be + past participle (PII). Thì được thể hiện qua dạng của be; PII giữ nguyên."],
      ["By-agent", "Chủ thể thực hiện có thể đưa vào sau by nếu quan trọng; thường lược bỏ khi đã rõ hoặc không cần nhấn mạnh."],
      ["Cấu trúc đặc biệt", "Modal + be + PII; have/get something done; It is said/believed that...; make + object + bare infinitive chuyển sang bị động thành be made + to V."]
    ],
    [["Present Simple passive", "am/is/are + PII"], ["Past Simple passive", "was/were + PII"], ["Present Perfect passive", "have/has been + PII"], ["Future passive", "will be + PII"], ["Modal passive", "modal + be + PII"], ["Have something done", "have/get + object + PII"]],
    ["be + PII", "by + agent (khi cần nêu người thực hiện)", "is/are being + PII", "has/have been + PII", "can/must/should be + PII"],
    [["The documents are checked every morning.", "Các tài liệu được kiểm tra mỗi buổi sáng."], ["The new bridge was completed last year.", "Cây cầu mới đã được hoàn thành năm ngoái."], ["The system has been updated.", "Hệ thống đã được cập nhật."], ["We had our office painted last weekend.", "Chúng tôi đã thuê người sơn lại văn phòng vào cuối tuần trước."]],
    ["Không dùng be + V nguyên mẫu; phải là be + PII.", "Giữ đúng thì qua dạng be (is, was, has been, will be...).", "Chỉ chuyển sang bị động khi động từ chủ động có tân ngữ phù hợp.", "Sau make trong bị động dùng to-infinitive: is made to do."],
    ["Chuyển câu chủ động sang bị động.", "Chọn đúng dạng bị động theo thì.", "Nhận diện cấu trúc bị động đặc biệt."],
    [
      q("The invoices _____ every Friday.", ["process", "are processed", "are processing", "processed"], 1, "Every Friday là thói quen; invoices nhận tác động, dùng hiện tại đơn bị động are processed."),
      q("The building _____ in 1998.", ["built", "was built", "is built", "has building"], 1, "In 1998 là quá khứ; bị động past simple: was built."),
      q("The software _____ recently.", ["has updated", "has been updated", "is updating", "was update"], 1, "Recently kết hợp kết quả đến hiện tại: has been updated."),
      q("All visitors must _____ at the front desk.", ["register", "be registered", "registered", "being register"], 1, "Modal passive: must + be + PII."),
      q("They will announce the results tomorrow. → The results _____ tomorrow.", ["will announce", "will be announced", "are announcing", "have announced"], 1, "Đối tượng results nhận hành động; tương lai bị động will be announced."),
      q("We had our computers _____ yesterday.", ["repair", "to repair", "repaired", "repairing"], 2, "Have something done: have + object + PII."),
      q("The manager made the staff _____ the report again.", ["check", "to check", "checked", "checking"], 0, "Make + object + bare infinitive trong chủ động."),
      q("The staff were made _____ the report again.", ["check", "to check", "checked", "checking"], 1, "Make ở bị động chuyển thành be made + to V.")
    ]),

  chapter(18, "Hòa hợp chủ ngữ và động từ", "Subject–Verb Agreement", "108–116",
    "Chia động từ theo chủ ngữ chính, chú ý cụm chen giữa, chủ ngữ ghép, đại từ bất định và cấu trúc either/neither.",
    [
      ["Nguyên tắc cơ bản", "Chủ ngữ số ít đi với động từ số ít; chủ ngữ số nhiều đi với động từ số nhiều. Cần tìm đúng chủ ngữ chính trước khi chia."],
      ["Cụm chen giữa", "Cụm giới từ và các cụm along with, together with, as well as, accompanied by không làm thay đổi số của chủ ngữ đứng trước."],
      ["Chủ ngữ nối bằng and/or", "Hai đối tượng khác nhau nối bằng and thường dùng động từ số nhiều. Either...or, neither...nor và not only...but also thường chia theo chủ ngữ gần động từ nhất."],
      ["Đại từ bất định", "Everyone, everybody, someone, nobody, each, either và neither thường đi với động từ số ít."],
      ["None/no và V-ing làm chủ ngữ", "None/no có thể thay đổi theo danh từ phía sau; V-ing dùng làm chủ ngữ thường nhận động từ số ít."]
    ],
    [["Singular subject", "Each / everyone / somebody + singular verb"], ["Subject + interrupting phrase", "S + along with/as well as + phrase + verb (theo S)"], ["And", "A and B + plural verb (nếu là hai đối tượng)"], ["Either/Neither/Not only", "Verb agrees with the nearer subject"], ["Gerund subject", "V-ing phrase + singular verb"]],
    ["each / every / everyone / nobody", "along with / as well as / together with", "either...or / neither...nor", "a number of vs the number of", "none of / no + noun"],
    [["The list of participants is on the desk.", "Danh sách người tham dự ở trên bàn."], ["The director, along with two assistants, is attending the meeting.", "Giám đốc cùng hai trợ lý đang tham dự cuộc họp."], ["Either the manager or the employees are responsible.", "Hoặc quản lý hoặc các nhân viên chịu trách nhiệm."], ["Learning new skills takes time.", "Việc học kỹ năng mới cần thời gian."]],
    ["Không chia theo danh từ gần động từ nếu đó chỉ là tân ngữ trong cụm giới từ.", "The number of + plural noun thường đi với động từ số ít; a number of + plural noun đi với số nhiều.", "Everyone không phải số nhiều dù mang nghĩa nhiều người.", "Với either...or, xem danh từ gần động từ nhất."],
    ["Tìm chủ ngữ chính của câu.", "Chia đúng động từ với chủ ngữ ghép và đại từ bất định.", "Tránh bị đánh lừa bởi danh từ trong cụm giới từ."],
    [
      q("The list of required documents _____ on the website.", ["are", "is", "were", "have"], 1, "Chủ ngữ chính là the list (số ít); of required documents chỉ là cụm bổ nghĩa."),
      q("Everyone in the two departments _____ invited.", ["are", "were", "have", "was"], 3, "Everyone luôn được xem là số ít: was invited."),
      q("The manager, together with the accountants, _____ attending.", ["are", "is", "were", "have"], 1, "Together with không tạo chủ ngữ ghép; chủ ngữ chính the manager số ít."),
      q("Either the assistants or the supervisor _____ the keys.", ["have", "has", "are", "were"], 1, "Chia theo chủ ngữ gần nhất là the supervisor (số ít): has."),
      q("A number of applicants _____ already arrived.", ["has", "have", "is", "was"], 1, "A number of + danh từ số nhiều thường dùng động từ số nhiều: have."),
      q("The number of applicants _____ increasing every year.", ["are", "have", "is", "were"], 2, "The number of là chủ ngữ số ít, nhấn số lượng: is increasing."),
      q("Neither the director nor the employees _____ available today.", ["is", "was", "are", "has"], 2, "Chia theo danh từ gần động từ nhất là employees (số nhiều): are."),
      q("Preparing monthly reports _____ part of her job.", ["are", "were", "is", "have"], 2, "Cụm V-ing làm chủ ngữ thường được xem là số ít: is.")
    ]),

  chapter(19, "Câu điều kiện", "Conditional Sentences", "117–122",
    "Diễn tả điều kiện có thể xảy ra, giả định trái hiện tại/quá khứ và kết quả hiện tại bắt nguồn từ một điều kiện trái quá khứ.",
    [
      ["Loại 1 – điều kiện có thể xảy ra", "Diễn tả điều kiện có thể xảy ra ở hiện tại/tương lai: If + hiện tại đơn, will/can/should + V."],
      ["Loại 2 – giả định trái hiện tại", "Diễn tả tình huống không có thật hoặc khó xảy ra ở hiện tại/tương lai: If + quá khứ đơn, would/could/should + V. Với be, giáo trình dùng were cho các ngôi."],
      ["Loại 3 – giả định trái quá khứ", "Diễn tả điều đã không xảy ra trong quá khứ: If + quá khứ hoàn thành, would/could/should have + PII."],
      ["Loại 4 – câu điều kiện hỗn hợp", "Điều kiện trái quá khứ dẫn đến kết quả trái hiện tại: If + quá khứ hoàn thành, mệnh đề chính dùng would + V; mệnh đề chính thường có now/today."],
      ["Biến thể và đảo ngữ", "But for/without có thể thay cho một số mệnh đề If. Đảo Should/Were/Had lên trước chủ ngữ; Unless = If...not." ]
    ],
    [["First conditional", "If + present simple, will/can/should + V"], ["Second conditional", "If + past simple (were), would/could/should + V"], ["Third conditional", "If + past perfect, would/could/should have + PII"], ["Mixed conditional", "If + past perfect, would + V (kết quả trái hiện tại)"], ["Unless", "Unless + affirmative clause ≈ If + negative clause"], ["Inversion", "Should/Were/Had + subject + ..."]],
    ["if", "unless", "provided/providing that", "as long as", "were", "had", "should"],
    [["If the shipment arrives today, we will notify you.", "Nếu lô hàng đến hôm nay, chúng tôi sẽ thông báo."], ["If I were the manager, I would review the plan.", "Nếu tôi là quản lý, tôi sẽ xem xét kế hoạch."], ["If they had checked the figures, they would have found the error.", "Nếu họ kiểm tra số liệu, họ đã phát hiện lỗi."], ["If I had been born in that town, I would like living there now.", "Nếu tôi sinh ra ở thị trấn đó, bây giờ tôi có lẽ sẽ thích sống ở đó."]],
    ["Trong mệnh đề If loại 1, thường dùng hiện tại đơn thay vì will.", "Phân biệt loại 2 (would + V), loại 3 (would have + PII) và loại 4 hỗn hợp (điều kiện trái quá khứ, kết quả trái hiện tại).", "Unless đã mang nghĩa phủ định, tránh thêm not nếu không có ý nghĩa đặc biệt.", "Đảo ngữ Had I known tương đương If I had known; But for/without có thể thay một số mệnh đề điều kiện."],
    ["Nhận diện đúng 4 loại câu điều kiện.", "Chọn đúng thì và động từ khiếm khuyết ở hai mệnh đề.", "Hiểu unless và dạng đảo ngữ."],
    [
      q("If the temperature _____ below zero tonight, the water pipes will freeze.", ["falls", "will fall", "fell", "would fall"], 0, "Điều kiện có thể xảy ra trong tương lai: loại 1, mệnh đề If dùng hiện tại đơn falls."),
      q("If the supplier confirms today, we _____ the order tomorrow.", ["place", "placed", "will place", "would place"], 2, "Điều kiện có thể xảy ra trong tương lai: loại 1, mệnh đề chính dùng will + V."),
      q("If I _____ more time, I would take an English course.", ["have", "had", "will have", "would have"], 1, "Would take chỉ giả định không có thật/khó xảy ra hiện tại: If + quá khứ đơn."),
      q("If the team had left earlier, it _____ the train.", ["would catch", "will catch", "would have caught", "caught"], 2, "Giả định trái quá khứ loại 3: would have + PII."),
      q("You will not receive the certificate unless you _____ the final test.", ["pass", "will pass", "passed", "would pass"], 0, "Unless = if...not; mệnh đề điều kiện tương lai vẫn dùng hiện tại đơn."),
      q("If I were you, I _____ the contract carefully.", ["read", "will read", "would read", "would have read"], 2, "If I were you là giả định loại 2; mệnh đề chính dùng would + V."),
      q("_____ I known about the delay, I would have changed my route.", ["Were", "Had", "Should", "Do"], 1, "Đảo ngữ câu điều kiện loại 3: Had I known = If I had known."),
      q("If she _____ the instructions, the device would work properly.", ["follows", "followed", "will follow", "has followed"], 1, "Would work diễn tả giả định loại 2; mệnh đề If dùng quá khứ đơn."),
      q("If I had accepted the offer, I _____ in Singapore now.", ["work", "would work", "would have worked", "will work"], 1, "Điều kiện trái quá khứ dẫn đến kết quả trái hiện tại (now): câu điều kiện hỗn hợp, If + past perfect, would + V.")
    ]),

  chapter(20, "Mệnh đề quan hệ", "Relative Clauses", "123–127",
    "Dùng đại từ và trạng từ quan hệ để bổ nghĩa cho danh từ, đồng thời phân biệt mệnh đề xác định và không xác định.",
    [
      ["Chức năng", "Mệnh đề quan hệ đứng sau danh từ/đại từ để cung cấp thông tin về người, vật, nơi chốn, thời gian hoặc lý do."],
      ["Đại từ quan hệ", "Who thường chỉ người làm chủ ngữ; whom chỉ người làm tân ngữ; which chỉ vật/sự việc; that có thể thay who/which trong mệnh đề xác định; whose chỉ sở hữu."],
      ["Trạng từ quan hệ", "Where chỉ nơi chốn (in/at which), when chỉ thời gian (on/in which), why chỉ lý do (for which)."],
      ["Mệnh đề xác định", "Thông tin cần thiết để nhận diện danh từ, không dùng dấu phẩy. Có thể dùng that trong nhiều trường hợp."],
      ["Mệnh đề không xác định", "Thông tin bổ sung, được ngăn cách bằng dấu phẩy. Không dùng that; đại từ quan hệ làm tân ngữ thường không được lược bỏ trong kiểu mệnh đề này."]
    ],
    [["People", "who + verb / whom + subject + verb / whose + noun"], ["Things", "which/that + clause (that chủ yếu trong defining clause)"], ["Place", "where + subject + verb = in/at which"], ["Time", "when + subject + verb = on/in which"], ["Reason", "why + subject + verb = for which"], ["Non-defining", "Noun, who/which/whose/where..., ... (không dùng that)"]],
    ["who / whom / whose", "which / that", "where / when / why", "dấu phẩy quanh mệnh đề", "the reason why", "the place where"],
    [["The employee who handles the invoices is on leave.", "Nhân viên phụ trách hóa đơn đang nghỉ phép."], ["The report, which was published yesterday, contains new figures.", "Báo cáo, được công bố hôm qua, có số liệu mới."], ["This is the office where the interview will take place.", "Đây là văn phòng nơi buổi phỏng vấn sẽ diễn ra."], ["I remember the day when we opened the store.", "Tôi nhớ ngày chúng ta mở cửa hàng."]],
    ["Dùng who/which theo danh từ được bổ nghĩa; phân biệt who (chủ ngữ) và whom (tân ngữ).", "Không dùng that trong mệnh đề quan hệ không xác định có dấu phẩy.", "Whose phải đứng trước danh từ: whose manager, whose office.", "Không nhầm where với which khi phía sau đã có đủ chủ ngữ và động từ."],
    ["Chọn đúng đại từ/trạng từ quan hệ.", "Phân biệt mệnh đề xác định và không xác định.", "Nhận biết chức năng chủ ngữ, tân ngữ và sở hữu."],
    [
      q("The woman _____ manages the sales team will attend the meeting.", ["which", "who", "whose", "where"], 1, "Danh từ chỉ người và đại từ quan hệ làm chủ ngữ: who."),
      q("The proposal, _____ was approved yesterday, will begin next month.", ["that", "who", "which", "whose"], 2, "Mệnh đề có dấu phẩy là không xác định; dùng which, không dùng that."),
      q("The employee to _____ you sent the email has replied.", ["who", "whom", "whose", "which"], 1, "Sau giới từ to và chỉ người ở vị trí tân ngữ, dùng whom."),
      q("The company _____ products are exported worldwide is expanding.", ["who", "which", "whose", "where"], 2, "Cần quan hệ sở hữu giữa company và products: whose products."),
      q("This is the building _____ the conference will be held.", ["when", "why", "where", "who"], 2, "Building là nơi chốn; dùng where = in which."),
      q("I still remember the year _____ the company was founded.", ["where", "when", "whose", "which"], 1, "Year là thời gian; dùng when = in which."),
      q("The reason _____ the shipment was delayed is unclear.", ["where", "when", "why", "who"], 2, "Reason đi với trạng từ quan hệ why = for which."),
      q("Employees _____ work remotely must attend the online briefing.", ["which", "whose", "who", "whom"], 2, "Employees là người và đại từ quan hệ làm chủ ngữ cho work: who.")
    ]),

  chapter(21, "Giản lược mệnh đề quan hệ", "Reduced Relative Clauses", "128–131",
    "Rút gọn mệnh đề quan hệ để câu gọn hơn bằng V-ing, quá khứ phân từ, to-infinitive hoặc cụm tính từ/giới từ.",
    [
      ["Dạng chủ động – V-ing", "Khi mệnh đề quan hệ mang nghĩa chủ động, có thể bỏ đại từ quan hệ và trợ động từ/to be, chuyển động từ thành V-ing."],
      ["Dạng bị động – PII", "Khi mệnh đề quan hệ mang nghĩa bị động, bỏ đại từ quan hệ và be, giữ động từ ở dạng quá khứ phân từ PII."],
      ["Dạng to-infinitive", "Dùng to V sau danh từ được bổ nghĩa khi trước danh từ có first, last, only, next, second hoặc số thứ tự trong cấu trúc phù hợp."],
      ["Cụm giới từ và tính từ", "Có thể bỏ đại từ quan hệ và to be trước cụm giới từ hoặc tính từ khi ý nghĩa vẫn rõ."],
      ["Điều kiện rút gọn", "Phải xác định quan hệ chủ động/bị động và bảo đảm phần còn lại vẫn bổ nghĩa đúng cho danh từ đứng trước."]
    ],
    [["Active", "N + who/which + V → N + V-ing"], ["Passive", "N + who/which + be + PII → N + PII"], ["Ordinal / only / first / last", "N + who/that + can/must... → N + to V (khi cấu trúc phù hợp)"], ["Prepositional phrase", "N + that is + preposition phrase → N + preposition phrase"], ["Adjective phrase", "N + who is + adjective → N + adjective"]],
    ["V-ing: nghĩa chủ động", "PII: nghĩa bị động", "the first/last/only", "the next / ordinal number", "cụm giới từ sau danh từ", "tính từ đứng sau danh từ"],
    [["The staff who are working at the front desk are helpful. → The staff working at the front desk are helpful.", "Nhân viên đang làm việc ở quầy lễ tân rất nhiệt tình."], ["The documents that were signed yesterday are ready. → The documents signed yesterday are ready.", "Các tài liệu được ký hôm qua đã sẵn sàng."], ["She was the first person who arrived. → She was the first person to arrive.", "Cô ấy là người đầu tiên đến."], ["The file that is on the desk is confidential. → The file on the desk is confidential.", "Tệp ở trên bàn là tài liệu mật."]],
    ["Không dùng V-ing cho mệnh đề bị động; dùng PII.", "Không bỏ chủ ngữ/động từ nếu việc rút gọn làm thay đổi chủ thể hành động.", "To V thường xuất hiện sau first, last, only và số thứ tự.", "Kiểm tra xem từ sau danh từ là cụm giới từ, tính từ hay mệnh đề đầy đủ."],
    ["Rút gọn mệnh đề quan hệ chủ động thành V-ing.", "Rút gọn mệnh đề bị động thành PII.", "Nhận biết cấu trúc to V và cụm giới từ/tính từ."],
    [
      q("The employees who are attending the workshop must sign in. → The employees _____ the workshop must sign in.", ["attend", "attending", "attended", "to attending"], 1, "Mệnh đề chủ động who are attending được rút gọn thành V-ing: attending."),
      q("The forms that were submitted yesterday are being reviewed. → The forms _____ yesterday are being reviewed.", ["submitting", "submit", "submitted", "to submit"], 2, "Mệnh đề bị động were submitted được rút gọn thành PII: submitted."),
      q("She was the only applicant _____ all the requirements.", ["meet", "meeting", "to meet", "met"], 2, "Sau the only applicant dùng to-infinitive: the only applicant to meet."),
      q("The machine _____ in the storage room is out of order.", ["that located", "located", "locating", "to locating"], 1, "Máy được đặt trong kho mang nghĩa bị động; rút gọn bằng PII located."),
      q("The person _____ near the entrance is our new director.", ["stand", "stood", "standing", "to stood"], 2, "Người đang đứng là chủ thể thực hiện hành động; dùng V-ing standing."),
      q("The reports _____ by the finance team are confidential.", ["preparing", "prepared", "prepare", "to prepare"], 1, "Reports được chuẩn bị bởi nhóm tài chính: nghĩa bị động, dùng PII prepared."),
      q("He was the first employee _____ the new software.", ["use", "using", "used", "to use"], 3, "Sau the first employee, cấu trúc to-infinitive: to use."),
      q("The keys that are on the counter belong to the receptionist. → The keys _____ the counter belong to the receptionist.", ["on", "being on", "are on", "to be on"], 0, "Bỏ that are trước cụm giới từ on the counter.")
    ]),

  chapter(22, "Mệnh đề danh ngữ", "Noun Clauses", "132–136",
    "Mệnh đề có chức năng như một danh từ, có thể làm chủ ngữ, tân ngữ hoặc bổ ngữ trong câu.",
    [
      ["Đặc điểm", "Mệnh đề danh ngữ thường bắt đầu bằng that, if, whether hoặc từ để hỏi như what, where, when, why, how, who."],
      ["Làm chủ ngữ", "Mệnh đề danh ngữ đứng đầu câu và được xem như một chủ ngữ số ít trong nhiều cấu trúc: That he passed surprised us."],
      ["Làm tân ngữ", "Đứng sau động từ như know, think, believe, explain, tell, ask, decide, understand..."],
      ["Sau giới từ / làm bổ ngữ", "Có thể đứng sau giới từ hoặc sau be/linking verb để bổ sung nội dung."],
      ["Trật tự từ trong câu hỏi gián tiếp", "Sau wh-word/if/whether dùng trật tự câu kể: từ hỏi + chủ ngữ + động từ, không đảo trợ động từ lên trước chủ ngữ."]
    ],
    [["Subject", "That/What/Whether + S + V + main verb"], ["Object", "S + V + that/what/where/if/whether + S + V"], ["After preposition", "preposition + wh-word/whether + S + V"], ["Indirect question", "Do you know + where/when/how + S + V?"], ["Wh-word + infinitive", "what/where/how + to V (khi chủ thể hiểu được)"]],
    ["that / whether / if", "what / where / why / how", "know / explain / decide / understand", "Do you know...?", "whether or not", "how to / what to"],
    [["What the client needs is a clear explanation.", "Điều khách hàng cần là một lời giải thích rõ ràng."], ["We do not know whether the office is open.", "Chúng tôi không biết văn phòng có mở cửa hay không."], ["Please explain how the system works.", "Vui lòng giải thích hệ thống hoạt động như thế nào."], ["The decision depends on what the board recommends.", "Quyết định phụ thuộc vào điều hội đồng đề xuất."]],
    ["Trong câu hỏi gián tiếp không đảo chủ ngữ và trợ động từ: where he works, không phải where does he work.", "Whether thường dùng khi nêu hai khả năng hoặc sau giới từ; if không phải lúc nào cũng thay được whether.", "Mệnh đề danh ngữ làm chủ ngữ thường được xem là số ít.", "Không nhầm what (điều mà) với which (cái nào trong một nhóm xác định)."],
    ["Xác định chức năng của mệnh đề danh ngữ.", "Chọn đúng từ nối mở đầu.", "Viết câu hỏi gián tiếp đúng trật tự từ."],
    [
      q("_____ the new policy will be successful remains uncertain.", ["Whether", "Which", "Whom", "Whereas"], 0, "Mệnh đề danh ngữ làm chủ ngữ; whether diễn tả liệu điều gì có xảy ra hay không."),
      q("The supervisor explained _____ the machine should be operated.", ["how", "what does", "how does", "which does"], 0, "Sau explained dùng mệnh đề danh ngữ trật tự câu kể: how + S + V."),
      q("Do you know where the signed contract _____?", ["is it", "it is", "does it", "is"], 3, "Câu hỏi gián tiếp giữ trật tự chủ ngữ trước động từ: where the signed contract is."),
      q("We are concerned about _____ the shipment will arrive on time.", ["if", "whether", "that if", "what"], 1, "Sau giới từ about, whether là lựa chọn phù hợp cho ý liệu có đúng không."),
      q("_____ the manager said surprised the entire team.", ["What", "Who did", "Where did", "Which did"], 0, "What the manager said là mệnh đề danh ngữ làm chủ ngữ."),
      q("I cannot remember _____ I put the access card.", ["where", "where did", "where do", "that where"], 0, "Sau remember dùng mệnh đề danh ngữ: where + S + V."),
      q("The final decision depends on _____ the committee recommends.", ["what", "which does", "what does", "that what"], 0, "Sau giới từ on cần mệnh đề danh ngữ; what the committee recommends."),
      q("The new employee needs to learn _____ to use the scheduling system.", ["what", "how", "whether", "that"], 1, "How to use = cách sử dụng; cấu trúc wh-word + to-infinitive.")
    ]),

  chapter(23, "Mệnh đề trạng ngữ", "Adverb Clauses", "137–141",
    "Mệnh đề phụ bổ nghĩa cho động từ hoặc cả mệnh đề chính, diễn tả thời gian, nơi chốn, lý do, mục đích, cách thức và sự tương phản.",
    [
      ["Thời gian", "Các liên từ when, while, before, after, since, until, as soon as, whenever... nối mệnh đề chỉ thời điểm hoặc khoảng thời gian."],
      ["Nơi chốn và lý do", "Where/wherever chỉ nơi chốn; because, since, as, now that, seeing that chỉ lý do."],
      ["Cách thức", "As, as if, as though diễn tả cách thức hoặc sự so sánh giả định."],
      ["Mục đích", "So that, in order that diễn tả mục đích; mệnh đề có thể dùng can/could/will/would tùy ngữ cảnh."],
      ["Tương phản/nhượng bộ", "Although, though, even though, whereas, while diễn tả sự đối lập hoặc nhượng bộ." ]
    ],
    [["Time", "when/while/before/after/until/as soon as + S + V"], ["Place", "where/wherever + S + V"], ["Reason", "because/since/as + S + V"], ["Purpose", "so that/in order that + S + can/could/will/would + V"], ["Concession", "although/even though/whereas/while + S + V"]],
    ["when / while / until / as soon as", "because / since / as", "where / wherever", "so that / in order that", "although / even though / whereas"],
    [["Please wait here until the technician arrives.", "Vui lòng đợi ở đây cho đến khi kỹ thuật viên đến."], ["Because the roads were flooded, the delivery was delayed.", "Vì đường bị ngập nên chuyến giao hàng bị hoãn."], ["She spoke slowly so that everyone could understand.", "Cô ấy nói chậm để mọi người có thể hiểu."], ["Although the task was difficult, the team completed it.", "Mặc dù nhiệm vụ khó, nhóm vẫn hoàn thành."]],
    ["Trong mệnh đề trạng ngữ thời gian nói về tương lai, thường dùng hiện tại đơn thay cho will.", "Because trả lời câu hỏi why; although thể hiện tương phản, không dùng đồng thời but trong cùng cấu trúc nối hai mệnh đề theo cách thông thường.", "So that thường theo sau bởi một mệnh đề đầy đủ có chủ ngữ và động từ.", "Phân biệt while mang nghĩa trong khi/thế nhưng theo ngữ cảnh."],
    ["Phân loại mệnh đề trạng ngữ theo ý nghĩa.", "Chọn liên từ phù hợp với quan hệ giữa hai ý.", "Dùng đúng thì trong mệnh đề thời gian tương lai."],
    [
      q("We will contact you as soon as the director _____.", ["will arrive", "arrives", "arrived", "would arrive"], 1, "Mệnh đề thời gian tương lai sau as soon as dùng hiện tại đơn: arrives."),
      q("The meeting was postponed _____ the speaker was ill.", ["although", "because", "whereas", "so that"], 1, "Mệnh đề sau nêu nguyên nhân: because."),
      q("Please save the file regularly _____ you do not lose your work.", ["so that", "although", "wherever", "since"], 0, "Ý mục đích: so that + mệnh đề."),
      q("_____ the product is expensive, many customers prefer it.", ["Because", "Although", "So that", "Until"], 1, "Hai ý tương phản; dùng although."),
      q("You may work _____ you feel most comfortable.", ["wherever", "because", "although", "until"], 0, "Wherever diễn tả bất cứ nơi nào."),
      q("The technician was checking the server _____ the alarm sounded.", ["while", "because", "so that", "although"], 0, "While nối hai sự việc cùng diễn ra; ngữ cảnh chỉ hành động đang xảy ra thì có sự việc khác xen vào."),
      q("We waited inside _____ the storm had passed.", ["until", "although", "because of", "where"], 0, "Until diễn tả hành động kéo dài đến khi mốc thời gian xảy ra."),
      q("_____ she had limited experience, she completed the assignment successfully.", ["Even though", "In order that", "Because of", "As soon as"], 0, "Even though + mệnh đề đầy đủ diễn tả nhượng bộ/tương phản.")
    ]),

  chapter(24, "Liên từ", "Conjunctions", "142–147",
    "Kết nối từ, cụm từ và mệnh đề bằng liên từ kết hợp, liên từ tương quan và liên từ phụ thuộc.",
    [
      ["Liên từ kết hợp", "FANBOYS gồm for, and, nor, but, or, yet, so; kết nối các thành phần cùng cấp hoặc hai mệnh đề độc lập."],
      ["Liên từ tương quan", "Các cặp both...and, either...or, neither...nor, not only...but also, whether...or phải đi theo cặp và giữ cấu trúc song song."],
      ["Liên từ phụ thuộc", "Because, although, if, unless, when, while, before, after, since, so that... nối mệnh đề phụ với mệnh đề chính."],
      ["Trạng từ liên kết", "However, therefore, consequently, otherwise, nevertheless là trạng từ liên kết, không phải liên từ kết hợp; cần dùng dấu câu phù hợp."],
      ["Tính song song", "Hai vế được nối nên có dạng ngữ pháp tương ứng, ví dụ danh từ với danh từ, động từ với động từ hoặc mệnh đề với mệnh đề."]
    ],
    [["Coordinating", "Clause, FANBOYS + clause"], ["Correlative", "both A and B / either A or B / neither A nor B"], ["Not only", "not only A but also B (A và B song song)"], ["Subordinating", "Because/although/if/when + dependent clause"], ["Conjunctive adverb", "Clause; however, clause. / Clause; therefore, clause."]],
    ["and / but / or / so / yet", "both...and", "either...or", "neither...nor", "not only...but also", "however / therefore / otherwise"],
    [["The report is concise but informative.", "Báo cáo ngắn gọn nhưng giàu thông tin."], ["Both the manager and the assistant attended.", "Cả quản lý và trợ lý đều tham dự."], ["You can contact us by phone or by email.", "Bạn có thể liên hệ qua điện thoại hoặc email."], ["The shipment was delayed; therefore, the client was notified.", "Lô hàng bị trễ; vì vậy khách hàng đã được thông báo."]],
    ["Không đặt although và but để nối cùng một cặp ý theo cấu trúc thông thường.", "Both...and, either...or, neither...nor và not only...but also cần đủ cặp.", "However thường cần dấu chấm hoặc chấm phẩy trước nó, không dùng như but.", "Đảm bảo hai vế sau liên từ tương quan song song về cấu trúc."],
    ["Phân biệt ba nhóm liên từ.", "Hoàn thành các cặp liên từ tương quan.", "Chọn dấu câu phù hợp với trạng từ liên kết."],
    [
      q("The new software is easy to use _____ highly effective.", ["but", "because", "although", "unless"], 0, "But nối hai tính chất tương phản trong một câu."),
      q("_____ the sales manager and the accountant will attend the meeting.", ["Either", "Both", "Neither", "Whether"], 1, "Cấu trúc both...and: Both the sales manager and the accountant."),
      q("You may submit the form either online _____ by mail.", ["nor", "but", "or", "and"], 2, "Cặp tương quan either...or."),
      q("The office was closed; _____, the meeting was moved online.", ["however", "therefore", "although", "but"], 1, "Vế sau là kết quả của vế trước; therefore là trạng từ liên kết, dùng sau dấu chấm phẩy."),
      q("The candidate is not only experienced _____ also highly organized.", ["and", "or", "but", "nor"], 2, "Cặp not only...but also."),
      q("Neither the printer _____ the copier is working.", ["or", "and", "nor", "but"], 2, "Cặp neither...nor."),
      q("The company expanded its services _____ customer demand increased.", ["because", "whereas", "unless", "although"], 0, "Mệnh đề sau nêu lý do công ty mở rộng dịch vụ: because."),
      q("The instructions were clear; _____, several users made mistakes.", ["therefore", "nevertheless", "because", "so that"], 1, "Hai ý tương phản bất ngờ; nevertheless là trạng từ liên kết, không phải liên từ FANBOYS.")
    ]),

  chapter(25, "Quá khứ phân từ – hiện tại phân từ", "Past & Present Participles", "148–151",
    "Nhận diện V-ing và PII trong thì, câu bị động, cụm phân từ và vai trò tính từ.",
    [
      ["Hiện tại phân từ – V-ing", "V-ing tham gia cấu tạo thì tiếp diễn, có thể làm tính từ, bổ ngữ hoặc mở đầu cụm phân từ; thường mang nghĩa chủ động/nguyên nhân."],
      ["Quá khứ phân từ – PII", "PII tham gia cấu tạo thì hoàn thành và bị động; cũng có thể làm tính từ hoặc cụm phân từ, thường mang nghĩa bị động/kết quả chịu tác động."],
      ["V-ing sau động từ/giới từ", "Một số động từ và cụm cố định theo sau bởi V-ing; sau giới từ cũng dùng danh từ hoặc V-ing."],
      ["Phân từ làm tính từ", "V-ing thường mô tả thứ gây ra cảm xúc (an interesting book); PII mô tả người/vật chịu cảm xúc (an interested reader)."],
      ["Cụm phân từ", "Cụm V-ing/PII có thể rút gọn mệnh đề quan hệ hoặc bổ sung thông tin; cần bảo đảm chủ thể của cụm phân từ phù hợp với chủ ngữ câu."]
    ],
    [["Present participle", "V-ing: active / causing an effect"], ["Past participle", "PII: passive / affected or completed"], ["Perfect participle", "Having + PII (chủ động hoàn tất trước hành động chính)"], ["Passive participle", "Being + PII / Having been + PII (tùy cấu trúc)"], ["After preposition", "Preposition + noun / V-ing"]],
    ["interesting vs interested", "boring vs bored", "exciting vs excited", "after/before/by/without + V-ing", "have/has/had + PII", "be + PII"],
    [["The instructions are confusing.", "Các hướng dẫn gây bối rối."], ["The customers were confused by the instructions.", "Khách hàng bị bối rối bởi các hướng dẫn."], ["The company is considering expanding its services.", "Công ty đang cân nhắc mở rộng dịch vụ."], ["Having completed the survey, the team analyzed the results.", "Sau khi hoàn thành khảo sát, nhóm phân tích kết quả."]],
    ["Không nhầm tính từ V-ing với PII: exciting mô tả thứ gây hứng thú, excited mô tả người cảm thấy hứng thú.", "Sau giới từ như after, before, without, by thường dùng V-ing.", "PII không đồng nghĩa lúc nào cũng là quá khứ; nó có thể làm tính từ hoặc thành phần bị động.", "Tránh dangling participle: cụm phân từ phải bổ nghĩa cho đúng chủ thể."],
    ["Phân biệt V-ing và PII theo nghĩa.", "Nhận diện phân từ trong các thì và câu bị động.", "Dùng đúng V-ing sau giới từ và trong cụm phân từ."],
    [
      q("The presentation was very _____. Everyone paid attention.", ["interested", "interesting", "interest", "interestingly"], 1, "Presentation gây ra sự hứng thú nên dùng tính từ V-ing: interesting."),
      q("The visitors were _____ by the confusing directions.", ["confusing", "confused", "confuse", "confusion"], 1, "Visitors là người chịu tác động/cảm thấy bối rối: confused."),
      q("The company is considering _____ a new branch.", ["open", "to open", "opening", "opened"], 2, "Consider thường theo sau bởi V-ing: considering opening."),
      q("After _____ the contract, both parties received a copy.", ["sign", "signing", "signed", "to sign"], 1, "Sau giới từ after dùng V-ing: after signing."),
      q("The products _____ in this factory are exported overseas.", ["manufacturing", "manufactured", "manufacture", "to manufacturing"], 1, "Products được sản xuất: nghĩa bị động, dùng PII manufactured."),
      q("The woman _____ at the reception desk is our new assistant.", ["stand", "stood", "standing", "to stand"], 2, "Cụm phân từ chủ động rút gọn mệnh đề who is standing: standing."),
      q("_____ the report, the analyst sent it to the director.", ["Having finished", "Have finished", "Finishing by", "To finishing"], 0, "Having + PII diễn tả hành động hoàn tất trước hành động chính."),
      q("The damaged equipment needs _____ immediately.", ["repair", "repairing", "to repairing", "repaired"], 1, "Need + V-ing có thể mang nghĩa bị động: needs repairing = needs to be repaired.")
    ]),

  chapter(26, "Câu giả định", "Subjunctive Mood", "152–156",
    "Dùng dạng giả định sau động từ yêu cầu/đề nghị, tính từ cần thiết, cấu trúc would rather và it is time.",
    [
      ["Giả định sau động từ", "Sau advise, demand, insist, propose, recommend, request, require, urge, suggest... có thể dùng that + S + động từ nguyên thể không to."],
      ["Giả định sau tính từ", "Các tính từ như important, necessary, essential, urgent, advisable, recommended... có thể theo sau bởi that + S + bare infinitive."],
      ["Would rather that", "Diễn tả mong muốn: hiện tại/tương lai trái thực tế dùng quá khứ đơn (were); quá khứ trái thực tế dùng had + PII."],
      ["It is time", "It is time + (for someone) + to V; It is high/about time + S + past simple để nói đã đến lúc nên làm việc gì."],
      ["Cách diễn đạt khác", "Các cụm come what may, if need be có hình thức đặc biệt; trong tiếng Anh-Anh đôi khi dùng should sau that, trong tiếng Anh-Mỹ có thể dùng bare infinitive."]
    ],
    [["Verb + that-clause", "recommend/demand/insist + that + S + V nguyên thể"], ["Adjective + that-clause", "It is important/necessary/essential that + S + V nguyên thể"], ["Would rather – hiện tại", "S1 + would rather (that) + S2 + past simple/were"], ["Would rather – quá khứ", "S1 + would rather (that) + S2 + had + PII"], ["It is time", "It is (high/about) time + S + past simple / for + object + to V"]],
    ["suggest / recommend / demand / insist / require", "It is essential / important / necessary that", "would rather that", "It is high/about time", "bare infinitive", "were / had + PII"],
    [["The manager requested that every applicant submit the form.", "Quản lý yêu cầu mọi ứng viên nộp biểu mẫu."], ["It is essential that the equipment be inspected regularly.", "Điều thiết yếu là thiết bị phải được kiểm tra thường xuyên."], ["I would rather you stayed here.", "Tôi muốn bạn ở lại đây hơn."], ["It is time we started the meeting.", "Đã đến lúc chúng ta bắt đầu cuộc họp."]],
    ["Sau suggest/recommend/require + that, kiểm tra cấu trúc giả định; không thêm -s cho chủ ngữ ngôi thứ ba.", "Sau would rather that, phân biệt mong muốn trái hiện tại (past simple) và trái quá khứ (past perfect).", "It is time + S + past simple có ý nghĩa hiện tại: đã đến lúc nên làm.", "Phân biệt suggest that + S + bare infinitive với suggest + V-ing."],
    ["Nhận diện các động từ và tính từ kích hoạt câu giả định.", "Chọn đúng bare infinitive, past simple hoặc past perfect.", "Dùng chính xác would rather và it is time."],
    [
      q("The board recommended that the proposal _____ revised.", ["is", "be", "was", "being"], 1, "Recommend that + S + bare infinitive; be là dạng nguyên thể giả định."),
      q("It is essential that every employee _____ the safety rules.", ["follows", "follow", "followed", "following"], 1, "Sau It is essential that, dùng bare infinitive follow, không thêm -s."),
      q("The manager insisted that the report _____ submitted before noon.", ["is", "be", "was", "being"], 1, "Insist that + S + be + PII là cấu trúc giả định ở thể bị động."),
      q("I would rather you _____ the issue with the director tomorrow.", ["discuss", "discussed", "will discuss", "had discussed"], 1, "Would rather that + S2 + past simple diễn tả mong muốn hiện tại/tương lai."),
      q("She would rather he _____ her about the change yesterday.", ["informs", "informed", "had informed", "will inform"], 2, "Mong muốn trái quá khứ: would rather + S + past perfect."),
      q("It is high time we _____ a decision.", ["make", "made", "will make", "have made"], 1, "It is high time + S + past simple dù ý nghĩa nói về hiện tại."),
      q("The doctor advised that he _____ more rest.", ["gets", "get", "got", "getting"], 1, "Advise that + S + bare infinitive: get."),
      q("The supervisor suggested _____ the training session until Monday.", ["to postpone", "postpone", "postponing", "postponed"], 2, "Suggest + V-ing khi không dùng mệnh đề that: suggested postponing.")
    ])
];

// -----------------------------------------------------------------------------
// App state, persistence and rendering
// -----------------------------------------------------------------------------
const DEFAULT_STATE = {
  completedChapters: [],
  clearedReviews: [],
  xp: 0,
  coins: 0,
  attempts: [],
  bestAccuracy: 0,
  lastAccuracy: null,
  finalExamBest: null
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (!saved || typeof saved !== "object") return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...saved };
  } catch (error) {
    console.warn("Could not read saved progress:", error);
    return structuredClone(DEFAULT_STATE);
  }
}

let progress = loadState();
let currentChapterId = 1;
let lastRunConfig = null;
let run = null;
let toastTimer = null;

const $ = (id) => document.getElementById(id);
const screens = ["homeScreen", "lessonScreen", "quizScreen", "resultScreen", "shopScreen"];

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); }
  catch (error) { console.warn("Could not save progress:", error); }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function showScreen(name) {
  screens.forEach((id) => {
    const element = $(id);
    const active = id === name;
    element.hidden = !active;
    element.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function notify(message) {
  const node = $("toast");
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove("show"), 2400);
}

function getLevel() { return Math.floor(progress.xp / 250) + 1; }
function chapterIsCompleted(id) { return progress.completedChapters.includes(id); }
function groupEndForChapter(id) { return Math.floor((id - 1) / 3) * 3 + 3; }

function isChapterUnlocked(id) {
  if (id === 1) return true;
  if (chapterIsCompleted(id)) return true;
  if (!chapterIsCompleted(id - 1)) return false;
  const groupStart = Math.floor((id - 1) / 3) * 3 + 1;
  if (groupStart > 1 && !progress.clearedReviews.includes(groupStart - 1)) return false;
  return true;
}

function reviewStatus(endId) {
  if (progress.clearedReviews.includes(endId)) return "passed";
  if (Array.from({ length: 3 }, (_, i) => endId - 2 + i).every(chapterIsCompleted)) return "ready";
  return "locked";
}

function finalExamUnlocked() {
  return CHAPTERS.every((item) => chapterIsCompleted(item.id));
}

function firstAvailableChapter() {
  return CHAPTERS.find((item) => !chapterIsCompleted(item.id) && isChapterUnlocked(item.id)) || null;
}

function renderHome() {
  const completed = progress.completedChapters.length;
  $("headerLevel").textContent = `LV. ${String(getLevel()).padStart(2, "0")}`;
  $("headerXP").textContent = `${progress.xp} XP`;
  window.Battle?.renderChip();
  $("statChapters").textContent = `${completed} / 26`;
  $("statXP").textContent = `${progress.xp} XP`;
  $("statReviews").textContent = `${progress.clearedReviews.length} / 8`;
  $("statAccuracy").textContent = progress.lastAccuracy == null ? "—" : `${progress.lastAccuracy}%`;
  $("chapterCounter").textContent = `${completed}/26`;
  $("overallProgress").style.width = `${completed / 26 * 100}%`;

  const next = firstAvailableChapter();
  $("nextLessonLabel").textContent = next ? `Chapter ${String(next.id).padStart(2, "0")} · ${next.title}` : (finalExamUnlocked() ? "Đã mở khóa kỳ thi cuối khóa" : "Bạn đã hoàn thành các chapter đang mở");
  $("continueButton").disabled = !next;
  $("continueButton").innerHTML = next ? 'Tiếp tục hành trình <span>➜</span>' : 'Đã hoàn thành chapter';

  $("chapterGrid").innerHTML = CHAPTERS.map((item) => {
    const completedHere = chapterIsCompleted(item.id);
    const unlocked = isChapterUnlocked(item.id);
    const status = completedHere ? "✓ Hoàn thành" : unlocked ? "● Đã mở khóa" : "🔒 Chưa mở khóa";
    return `<button class="chapter-card ${completedHere ? "completed" : ""} ${unlocked ? "" : "is-locked"}" data-chapter="${item.id}" type="button" ${unlocked ? "" : "disabled"}>
      <span class="chapter-card-top"><span class="chapter-number">${String(item.id).padStart(2, "0")}</span><span class="chapter-status">${status}</span></span>
      <h3>${escapeHTML(item.title)}</h3>
      <small>${escapeHTML(item.enTitle)}</small>
      <div class="chapter-mini-progress"><span style="width:${completedHere ? 100 : 0}%"></span></div>
      <small>${item.questions.length} câu trong ngân hàng · ${completedHere ? "★" : unlocked ? "↗" : "🔒"}</small>
    </button>`;
  }).join("");

  $("reviewGrid").innerHTML = CHECKPOINTS.map((endId, index) => {
    const status = reviewStatus(endId);
    const startId = endId - 2;
    const label = status === "passed" ? "Đã vượt qua" : status === "ready" ? "Sẵn sàng" : "Hoàn thành 3 chapter để mở";
    return `<button class="review-card ${status === "passed" ? "is-complete" : ""} ${status === "locked" ? "is-locked" : ""}" data-review="${endId}" type="button" ${status === "locked" ? "disabled" : ""}>
      <span class="review-icon">${status === "passed" ? "✓" : status === "ready" ? "⚔" : "🔒"}</span>
      <span><strong>Checkpoint ${String(index + 1).padStart(2, "0")}</strong><small>Chapter ${startId}–${endId} · 9 câu</small><small>${label}</small></span>
    </button>`;
  }).join("");

  const finalReady = finalExamUnlocked();
  $("finalExamButton").disabled = !finalReady;
  $("finalExamButton").textContent = finalReady ? "Bắt đầu kỳ thi →" : `${completed}/26 chapter`;
}

function renderLesson(id) {
  const item = CHAPTERS.find((chapterItem) => chapterItem.id === id);
  if (!item || !isChapterUnlocked(id)) return notify("Bạn cần hoàn thành chapter và checkpoint trước đó.");
  currentChapterId = id;
  $("lessonEyebrow").textContent = `CHAPTER ${String(id).padStart(2, "0")} · ${item.enTitle.toUpperCase()}`;
  $("lessonTitle").textContent = item.title;
  $("lessonSummary").textContent = item.summary;
  $("lessonNumber").textContent = String(id).padStart(2, "0");
  $("lessonRules").innerHTML = item.rules.map(([title, body], i) => `<article class="theory-item"><span class="theory-index">${String(i + 1).padStart(2, "0")}</span><div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(body)}</p></div></article>`).join("");
  $("lessonPatterns").innerHTML = item.patterns.map(([title, body]) => `<div class="pattern-item"><div><strong>${escapeHTML(title)}</strong><code>${escapeHTML(body)}</code></div></div>`).join("");
  $("lessonSignals").innerHTML = item.signals.map((signal) => `<span class="signal-pill">${escapeHTML(signal)}</span>`).join("");
  $("lessonExamples").innerHTML = item.examples.map(([en, vi]) => `<article class="example-item"><strong>${escapeHTML(en)}</strong><span>${escapeHTML(vi)}</span></article>`).join("");
  $("lessonTips").innerHTML = item.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join("");
  $("lessonObjectives").innerHTML = item.objectives.map((objective) => `<li>${escapeHTML(objective)}</li>`).join("");
  $("lessonSource").textContent = `Bài ${id} trong giáo trình · trang ${item.pages}. Nội dung được diễn giải cho ứng dụng; câu hỏi luyện tập được biên soạn mới.`;
  const completed = chapterIsCompleted(id);
  $("lessonProgressText").textContent = completed ? "Đã hoàn thành ✓" : "Chưa hoàn thành";
  $("lessonProgressBar").style.width = completed ? "100%" : "0%";
  $("lessonProgressHint").textContent = completed ? "Bạn có thể luyện lại để củng cố kiến thức hoặc tiếp tục chapter kế tiếp." : `Hoàn thành bài quiz ${Math.min(QUIZ_SIZE, item.questions.length)} câu (bốc ngẫu nhiên từ ${item.questions.length} câu) và đạt tối thiểu ${PASS_MARK}% để vượt qua chapter.`;
  $("startChapterQuiz").textContent = completed ? "Luyện tập lại ↻" : "Bắt đầu trận đấu ⚔";
  showScreen("lessonScreen");
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildReviewQuestions(endId) {
  const ids = [endId - 2, endId - 1, endId];
  return ids.flatMap((id) => {
    const source = CHAPTERS[id - 1];
    return shuffle(source.questions).slice(0, 3).map((question) => ({ ...question, chapterId: id, topic: source.title }));
  });
}

function buildFinalExamQuestions() {
  return shuffle(CHAPTERS.flatMap((item) => shuffle(item.questions).slice(0, 2).map((question) => ({
    ...question, chapterId: item.id, topic: item.title
  }))));
}

function startRun(config) {
  if (run?.timerId) clearInterval(run.timerId);
  lastRunConfig = { ...config };
  const questions = config.questions;
  const isExam = config.mode === "exam";
  const maxHp = config.mode === "chapter" ? 6 : config.mode === "review" ? 4 : 999;
  run = {
    mode: config.mode,
    chapterId: config.chapterId || null,
    reviewEndId: config.reviewEndId || null,
    questions,
    index: 0,
    answers: Array(questions.length).fill(null),
    correct: 0,
    score: 0,
    hp: maxHp,
    maxHp,
    startedAt: Date.now(),
    timerId: null,
    secondsRemaining: isExam ? 45 * 60 : null,
    deadline: isExam ? Date.now() + 45 * 60 * 1000 : null,
    paused: false,
    finished: false,
    earnedXP: 0
  };
  $("quizModeLabel").textContent = config.mode === "chapter" ? "CHAPTER BATTLE" : config.mode === "review" ? "CHECKPOINT TRIAL" : "FINAL GRAMMAR EXAM";
  $("quizEyebrow").textContent = config.mode === "chapter" ? `CHAPTER ${String(config.chapterId).padStart(2, "0")}` : config.mode === "review" ? `CHECKPOINT · CHAPTER ${config.reviewEndId - 2}–${config.reviewEndId}` : "ALL 26 CHAPTERS";
  $("quizTitle").textContent = config.mode === "chapter" ? CHAPTERS[config.chapterId - 1].title : config.mode === "review" ? `Ôn tập Chapter ${config.reviewEndId - 2}–${config.reviewEndId}` : "Final Grammar Exam";
  $("quizSubtitle").textContent = config.mode === "exam" ? "52 câu hỏi · 45 phút · Có thể bỏ qua và quay lại câu chưa làm." : config.mode === "review" ? "9 câu hỏi tổng hợp · Tối thiểu 70% để vượt checkpoint." : `Trả lời ${questions.length} câu ngẫu nhiên · Tối thiểu ${PASS_MARK}% để hoàn thành chapter.`;
  $("timerChip").hidden = !isExam;
  $("battleHud").hidden = isExam;
  $("questionMap").hidden = !isExam;
  $("exitQuizButton").textContent = isExam ? "← Thoát kỳ thi" : "Ⅱ Tạm dừng";
  $("pauseOverlay").hidden = true;
  showScreen("quizScreen");
  window.Battle?.start(run);
  renderQuestion();
  if (isExam) startExamTimer();
}

function startChapterQuiz(id) {
  const item = CHAPTERS[id - 1];
  startRun({ mode: "chapter", chapterId: id, questions: shuffle(item.questions).slice(0, QUIZ_SIZE).map((question) => ({ ...question, chapterId: id, topic: item.title })) });
}

function startReview(endId) {
  if (reviewStatus(endId) === "locked") return notify("Bạn cần hoàn thành đủ 3 chapter trước.");
  startRun({ mode: "review", reviewEndId: endId, questions: shuffle(buildReviewQuestions(endId)) });
}

function startFinalExam() {
  if (!finalExamUnlocked()) return notify("Hãy hoàn thành đủ 26 chapter trước khi thi cuối khóa.");
  startRun({ mode: "exam", questions: buildFinalExamQuestions() });
}

function renderHud() {
  if (!run || run.mode === "exam") return;
  $("playerHpText").textContent = `${run.hp} / ${run.maxHp}`;
  $("playerHpBar").style.width = `${run.hp / run.maxHp * 100}%`;
  $("playerHearts").textContent = "❤️ ".repeat(run.hp) + "🖤 ".repeat(run.maxHp - run.hp);
  const bossMax = run.questions.length;
  const bossHp = Math.max(0, bossMax - run.correct);
  $("bossHpText").textContent = `${bossHp} HP`;
  $("bossHpBar").style.width = `${bossHp / bossMax * 100}%`;
}

function renderQuestion() {
  if (!run || run.finished) return;
  const question = run.questions[run.index];
  const currentAnswer = run.answers[run.index];
  $("questionNumber").textContent = `QUESTION ${String(run.index + 1).padStart(2, "0")} / ${String(run.questions.length).padStart(2, "0")}`;
  $("questionTopic").textContent = run.mode === "chapter" ? question.topic : `CHAPTER ${String(question.chapterId).padStart(2, "0")} · ${question.topic}`;
  $("quizProgressBar").style.width = `${(run.index + (currentAnswer !== null ? 1 : 0)) / run.questions.length * 100}%`;
  $("quizScore").textContent = run.score.toLocaleString("en-US");
  $("quizQuestion").textContent = question.text;
  $("answerFeedback").hidden = currentAnswer === null;
  $("answerFeedback").className = "answer-feedback";
  $("answerFeedback").innerHTML = "";
  if (currentAnswer !== null) {
    const correct = currentAnswer === question.answer;
    $("answerFeedback").hidden = false;
    $("answerFeedback").classList.add(correct ? "correct" : "wrong");
    $("answerFeedback").innerHTML = `<strong>${correct ? "✓ Chính xác!" : "✕ Chưa chính xác"}</strong><p>Đáp án: <b>${QUESTION_LABELS[question.answer]}. ${escapeHTML(question.options[question.answer])}</b></p><p>${escapeHTML(question.explanation)}</p>`;
  }
  $("quizOptions").innerHTML = question.options.map((option, i) => {
    let stateClass = "";
    if (currentAnswer !== null) {
      if (i === question.answer) stateClass = "correct";
      else if (i === currentAnswer) stateClass = "wrong";
    }
    return `<button class="quiz-option ${stateClass}" data-option="${i}" type="button" ${currentAnswer !== null ? "disabled" : ""}>
      <span class="option-letter">${QUESTION_LABELS[i]}</span><span>${escapeHTML(option)}</span>${i === question.answer && currentAnswer !== null ? "<b>✓</b>" : ""}
    </button>`;
  }).join("");
  $("nextQuestionButton").hidden = currentAnswer === null && run.mode !== "exam";
  $("nextQuestionButton").textContent = run.index === run.questions.length - 1 ? (run.mode === "exam" ? "Nộp bài thi →" : "Xem kết quả →") : currentAnswer === null ? "Bỏ qua câu →" : "Câu tiếp theo →";
  $("quizHint").textContent = currentAnswer !== null ? "Đọc giải thích rồi tiếp tục nhé." : run.mode === "exam" ? "Bạn có thể bỏ qua câu này và quay lại sau." : "Chọn đáp án đúng để tấn công!";
  renderHud();
  window.Battle?.sync();
  if (run.mode === "exam") renderQuestionMap();
}

function renderQuestionMap() {
  $("questionMap").innerHTML = `<div class="question-map-title">BẢN ĐỒ CÂU HỎI · ĐÃ TRẢ LỜI ${run.answers.filter((value) => value !== null).length}/${run.questions.length}</div><div class="question-map-grid">${run.questions.map((_, i) => `<button class="question-map-item ${run.answers[i] !== null ? "done" : ""} ${i === run.index ? "is-current" : ""}" data-jump="${i}" type="button">${i + 1}</button>`).join("")}</div>`;
}

function answerQuestion(optionIndex) {
  if (!run || run.finished || run.answers[run.index] !== null) return;
  const question = run.questions[run.index];
  run.answers[run.index] = optionIndex;
  window.Battle?.hit(optionIndex === question.answer, optionIndex);
  if (optionIndex === question.answer) {
    run.correct++;
    run.score += 100;
    run.earnedXP += 10;
    if (run.mode !== "exam") run.hp = run.hp;
  } else if (run.mode !== "exam") {
    run.hp--;
  }
  renderQuestion();
  if (run.mode !== "exam" && run.hp <= 0) {
    $("quizHint").textContent = "Bạn đã hết HP. Trận đấu kết thúc!";
    $("nextQuestionButton").hidden = false;
    $("nextQuestionButton").textContent = "Xem kết quả →";
    run.outOfHp = true;
  }
}

function nextQuestion() {
  if (!run || run.finished) return;
  if (run.mode !== "exam" && run.answers[run.index] === null) return;
  if (run.outOfHp || run.index >= run.questions.length - 1) return finishRun(run.mode === "exam" && run.answers.filter((value) => value !== null).length < run.questions.length ? "submitted" : "completed");
  run.index++;
  renderQuestion();
}

function jumpToQuestion(index) {
  if (!run || run.mode !== "exam" || index < 0 || index >= run.questions.length) return;
  run.index = index;
  renderQuestion();
}

function startExamTimer() {
  const update = () => {
    if (!run || run.finished || run.paused) return;
    // Use a real deadline so background-tab timer throttling cannot extend the exam.
    run.secondsRemaining = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
    const minutes = Math.floor(run.secondsRemaining / 60);
    const seconds = run.secondsRemaining % 60;
    $("timerText").textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    $("timerChip").classList.toggle("urgent", run.secondsRemaining <= 5 * 60);
    if (run.secondsRemaining <= 0) finishRun("time");
  };
  update();
  run.timerId = setInterval(update, 1000);
}

function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)} phút ${String(total % 60).padStart(2, "0")} giây`;
}

function finishRun(reason = "completed") {
  if (!run || run.finished) return;
  run.finished = true;
  if (run.timerId) clearInterval(run.timerId);
  const attempted = run.answers.filter((value) => value !== null).length;
  const correct = run.correct;
  const accuracy = attempted ? Math.round(correct / run.questions.length * 100) : 0;
  const completeSet = attempted === run.questions.length;
  const passed = accuracy >= PASS_MARK && (run.mode === "exam" || !run.outOfHp);
  const elapsed = Date.now() - run.startedAt;
  let bonus = 0;
  if (passed) {
    bonus = run.mode === "chapter" ? 40 : run.mode === "review" ? 80 : 250;
    if (run.mode === "chapter" && !chapterIsCompleted(run.chapterId)) {
      progress.completedChapters.push(run.chapterId);
      progress.completedChapters.sort((a, b) => a - b);
    }
    if (run.mode === "review" && !progress.clearedReviews.includes(run.reviewEndId)) {
      progress.clearedReviews.push(run.reviewEndId);
      progress.clearedReviews.sort((a, b) => a - b);
    }
  }
  const gainedXP = run.earnedXP + bonus;
  progress.xp += gainedXP;
  const coinGain = passed ? Math.ceil(gainedXP / 5) : Math.floor(run.earnedXP / 10);
  progress.coins += coinGain;
  progress.lastAccuracy = accuracy;
  progress.bestAccuracy = Math.max(progress.bestAccuracy, accuracy);
  progress.attempts.push({ mode: run.mode, chapterId: run.chapterId, reviewEndId: run.reviewEndId, accuracy, correct, total: run.questions.length, attempted, passed, at: new Date().toISOString() });
  if (run.mode === "exam" && (progress.finalExamBest === null || accuracy > progress.finalExamBest)) progress.finalExamBest = accuracy;
  saveState();

  const title = run.mode === "exam" ? (passed ? "Bạn đã chinh phục Grammar Guardian!" : "Kỳ thi đã kết thúc") : run.mode === "review" ? (passed ? "Checkpoint đã vượt qua!" : "Chưa vượt qua checkpoint") : (passed ? "Chapter hoàn thành!" : "Trận đấu kết thúc");
  $("resultTrophy").textContent = passed ? "🏆" : "🛡️";
  $("resultEyebrow").textContent = run.mode === "exam" ? "FINAL EXAM RESULT" : run.mode === "review" ? "CHECKPOINT RESULT" : "CHAPTER RESULT";
  $("resultTitle").textContent = title;
  const reasonText = reason === "time" ? "Hết thời gian; bài thi được tự động nộp." : reason === "submitted" ? "Bạn đã nộp bài thi." : run.outOfHp ? "Bạn đã hết HP trước khi hoàn thành tất cả câu hỏi." : "Bạn đã hoàn thành lượt làm bài.";
  $("resultMessage").textContent = `${reasonText} ${passed ? "Bạn đạt yêu cầu và nhận thưởng." : `Cần đạt ít nhất ${PASS_MARK}% để vượt qua. Hãy xem lại lời giải và thử lại.`}`;
  $("resultScore").textContent = run.score.toLocaleString("en-US");
  $("resultCorrect").textContent = `${correct}/${run.questions.length} · ${attempted} đã làm`;
  $("resultAccuracy").textContent = `${accuracy}%`;
  $("resultXP").textContent = `+${gainedXP} XP · +${coinGain} 🪙`;
  $("resultTime").textContent = formatDuration(elapsed);
  $("resultAnswerList").innerHTML = run.questions.map((question, i) => {
    const selected = run.answers[i];
    const good = selected === question.answer;
    return `<article class="result-answer-item"><div class="answer-line"><span>Câu ${i + 1} · Chapter ${String(question.chapterId || run.chapterId || run.reviewEndId - 2).padStart(2, "0")}</span><b class="${good ? "good" : "bad"}">${selected === null ? "Chưa trả lời" : good ? "✓ Đúng" : "✕ Sai"}</b></div><p><strong>${escapeHTML(question.text)}</strong></p><p>Đáp án đúng: <b>${QUESTION_LABELS[question.answer]}. ${escapeHTML(question.options[question.answer])}</b>${selected !== null && !good ? `<br>Bạn chọn: ${QUESTION_LABELS[selected]}. ${escapeHTML(question.options[selected])}` : ""}</p><p>${escapeHTML(question.explanation)}</p></article>`;
  }).join("");
  $("retryButton").textContent = "Thử lại ↻";
  $("continueResultButton").textContent = run.mode === "chapter" ? "Tiếp tục học →" : "Về bản đồ →";
  showScreen("resultScreen");
  renderHome();
}

function retryLastRun() {
  if (!lastRunConfig) return showScreen("homeScreen");
  if (lastRunConfig.mode === "chapter") startChapterQuiz(lastRunConfig.chapterId);
  else if (lastRunConfig.mode === "review") startReview(lastRunConfig.reviewEndId);
  else startFinalExam();
}

function returnHome() {
  if (run?.timerId) clearInterval(run.timerId);
  run = null;
  $("pauseOverlay").hidden = true;
  renderHome();
  showScreen("homeScreen");
}

function togglePause(paused) {
  if (!run || run.mode === "exam" || run.finished) return;
  run.paused = paused;
  $("pauseOverlay").hidden = !paused;
}

function continueAfterResult() {
  const old = lastRunConfig;
  returnHome();
  if (old?.mode === "chapter" || old?.mode === "review") {
    const next = firstAvailableChapter();
    if (next) renderLesson(next.id);
    else if (old.mode === "chapter" && old.chapterId && old.chapterId % 3 === 0) {
      notify("Chapter đã hoàn thành. Hãy làm bài Checkpoint mới mở để tiếp tục.");
    }
  }
}

function attachEvents() {
  $("brandHome").addEventListener("click", (event) => { event.preventDefault(); returnHome(); });
  $("homeButtonTop").addEventListener("click", returnHome);
  $("backToHomeFromLesson").addEventListener("click", returnHome);
  $("resultHomeButton").addEventListener("click", returnHome);
  $("continueButton").addEventListener("click", () => { const next = firstAvailableChapter(); if (next) renderLesson(next.id); });
  $("chapterGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-chapter]");
    if (button) renderLesson(Number(button.dataset.chapter));
  });
  $("reviewGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-review]");
    if (button) startReview(Number(button.dataset.review));
  });
  $("finalExamButton").addEventListener("click", startFinalExam);
  $("startChapterQuiz").addEventListener("click", () => startChapterQuiz(currentChapterId));
  $("quizOptions").addEventListener("click", (event) => {
    const button = event.target.closest("[data-option]");
    if (button) answerQuestion(Number(button.dataset.option));
  });
  $("nextQuestionButton").addEventListener("click", nextQuestion);
  $("questionMap").addEventListener("click", (event) => {
    const button = event.target.closest("[data-jump]");
    if (button) jumpToQuestion(Number(button.dataset.jump));
  });
  $("exitQuizButton").addEventListener("click", () => {
    if (run?.mode === "exam") {
      if (confirm("Thoát kỳ thi và nộp bài hiện tại?")) finishRun("submitted");
    } else togglePause(true);
  });
  $("resumeButton").addEventListener("click", () => togglePause(false));
  $("quitButton").addEventListener("click", returnHome);
  $("retryButton").addEventListener("click", retryLastRun);
  $("continueResultButton").addEventListener("click", continueAfterResult);
}

function validateContent() {
  const problems = [];
  if (CHAPTERS.length !== 26) problems.push(`Expected 26 chapters, found ${CHAPTERS.length}`);
  CHAPTERS.forEach((item) => {
    if (item.questions.length !== 40) problems.push(`Chapter ${item.id} should have exactly 40 questions, found ${item.questions.length}`);
    item.questions.forEach((question, index) => {
      if (question.options.length !== 4 || question.answer < 0 || question.answer > 3) problems.push(`Invalid question ${index + 1} in chapter ${item.id}`);
    });
  });
  if (problems.length) console.error("Grammar Quest content validation:", problems);
  else console.info(`Grammar Quest ready: ${CHAPTERS.length} chapters, exactly 40 questions per chapter (${CHAPTERS.reduce((sum, item) => sum + item.questions.length, 0)} total).`);
}

function init() {
  validateContent();
  attachEvents();
  renderHome();
  showScreen("homeScreen");
}

document.addEventListener("DOMContentLoaded", init);

