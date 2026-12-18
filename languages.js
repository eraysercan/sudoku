// Classic controls. Additional help pages fall back to English.
window.moreLanguages=[
'de|Deutsch|Rückgängig|Löschen|Notiz|Hinweis|Pause|Weiter|Fehler|Neues Spiel|Tagesrätsel|Einfach|Mittel|Schwer|Experte|Menü|Einstellungen|Teilen|Statistik|Spiel|Design|an|aus',
'it|Italiano|Annulla|Cancella|Nota|Aiuto|Pausa|Riprendi|Errori|Nuova partita|Sfida giornaliera|Facile|Medio|Difficile|Esperto|Menu|Impostazioni|Condividi|Statistiche|Gioco|Tema|sì|no',
'az|Azərbaycanca|Geri al|Sil|Qeyd|İpucu|Fasilə|Davam et|Səhv|Yeni oyun|Günün tapmacası|Asan|Orta|Çətin|Ekspert|Menyu|Ayarlar|Paylaş|Statistika|Oyun|Mövzu|açıq|bağlı',
'nl|Nederlands|Herstel|Wis|Notitie|Hint|Pauze|Verder|Fout|Nieuw spel|Dagpuzzel|Makkelijk|Gemiddeld|Moeilijk|Expert|Menu|Instellingen|Delen|Statistieken|Spel|Thema|aan|uit',
'pl|Polski|Cofnij|Usuń|Notatka|Podpowiedź|Pauza|Wznów|Błąd|Nowa gra|Zadanie dnia|Łatwy|Średni|Trudny|Ekspert|Menu|Ustawienia|Udostępnij|Statystyki|Gra|Motyw|wł.|wył.',
'uk|Українська|Назад|Стерти|Нотатка|Підказка|Пауза|Далі|Помилка|Нова гра|Задача дня|Легко|Середньо|Важко|Експерт|Меню|Налаштування|Поділитися|Статистика|Гра|Тема|увімк.|вимк.',
'ko|한국어|실행 취소|삭제|메모|힌트|일시 정지|계속|실수|새 게임|오늘의 퍼즐|쉬움|보통|어려움|전문가|메뉴|설정|공유|통계|게임|테마|켬|끔',
'id|Bahasa Indonesia|Urungkan|Hapus|Catatan|Petunjuk|Jeda|Lanjut|Kesalahan|Gim baru|Teka-teki harian|Mudah|Sedang|Sulit|Ahli|Menu|Pengaturan|Bagikan|Statistik|Gim|Tema|aktif|mati',
'sv|Svenska|Ångra|Radera|Notering|Ledtråd|Paus|Fortsätt|Fel|Nytt spel|Dagens pussel|Lätt|Medel|Svårt|Expert|Meny|Inställningar|Dela|Statistik|Spel|Tema|på|av',
'ro|Română|Anulează|Șterge|Notă|Indiciu|Pauză|Continuă|Greșeală|Joc nou|Puzzle zilnic|Ușor|Mediu|Greu|Expert|Meniu|Setări|Distribuie|Statistici|Joc|Temă|pornit|oprit',
'el|Ελληνικά|Αναίρεση|Σβήσε|Σημείωση|Βοήθεια|Παύση|Συνέχεια|Λάθος|Νέο παιχνίδι|Γρίφος ημέρας|Εύκολο|Μέτριο|Δύσκολο|Ειδικός|Μενού|Ρυθμίσεις|Κοινοποίηση|Στατιστικά|Παιχνίδι|Θέμα|ναι|όχι',
'vi|Tiếng Việt|Hoàn tác|Xóa|Ghi chú|Gợi ý|Tạm dừng|Tiếp tục|Lỗi|Ván mới|Câu đố hôm nay|Dễ|Vừa|Khó|Chuyên gia|Menu|Cài đặt|Chia sẻ|Thống kê|Trò chơi|Chủ đề|bật|tắt'
].map(s=>{
 const [code,name,...v]=s.split('|')
 const keys='Geri al|Sil|Not|İpucu|Duraklat|Devam et|Hata|Yeni oyun|Günün bulmacası|Kolay|Orta|Zor|Uzman|Menü|Ayarlar|Paylaş|İstatistik|Oyun|Tema|açık|kapalı'.split('|')
 return {code,name,labels:Object.fromEntries(keys.map((k,i)=>[k,v[i]]))}
})
