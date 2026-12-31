// Inhalte für „Hochstapler“, alles fest auf Deutsch | Russisch.
// w: Geheimwörter je Kategorie. q: „Wer von uns …?“. b: „Bibel oder Bluff?“ (1 = steht drin, 0 = nicht),
// letztes Feld: Schwierigkeit 1 leicht, 2 mittel, 3 Experte. Neue Zeilen nur hinten anhängen.
const zeilen=s=>s.trim().split("\n").map(z=>z.split("|").map(x=>x.trim()));
window.HS={
w:{
bibel:["Bibel","Библия",zeilen(`
Arche Noah|Ноев ковчег
David und Goliat|Давид и Голиаф
Jona im Fisch|Иона в рыбе
Turmbau zu Babel|Вавилонская башня
Garten Eden|Райский сад
Die Zehn Gebote|Десять заповедей
Der brennende Dornbusch|Горящий куст
Der Durchzug durchs Meer|Переход через море
Daniel in der Löwengrube|Даниил во рву со львами
Simsons Haare|Волосы Самсона
Der verlorene Sohn|Блудный сын
Der barmherzige Samariter|Добрый самарянин
Das goldene Kalb|Золотой телец
Die Mauern von Jericho|Стены Иерихона
Josefs bunter Rock|Разноцветная одежда Иосифа
Manna vom Himmel|Манна небесная
Die Heuschreckenplage|Нашествие саранчи
Die Hochzeit zu Kana|Брак в Кане
Zachäus auf dem Baum|Закхей на дереве
Petrus geht auf dem Wasser|Пётр идёт по воде
Die Speisung der Fünftausend|Насыщение пяти тысяч
Die Weisen aus dem Morgenland|Волхвы с Востока
Lots Frau als Salzsäule|Жена Лота, соляной столп
Bileams Eselin|Валаамова ослица
König Salomo|Царь Соломон
Königin Ester|Царица Есфирь
Das Linsengericht|Чечевичная похлёбка
Judas und die 30 Silberstücke|Иуда и 30 сребреников
Der Stern von Bethlehem|Вифлеемская звезда
Das verlorene Schaf|Заблудшая овца`)],
feiern:["Feiern und Silvester","Праздники и Новый год",zeilen(`
Feuerwerk|Салют
Sektkorken|Пробка от шампанского
Gute Vorsätze|Обещания самому себе на Новый год
Olivier-Salat|Салат оливье
Weihnachtsbaum|Новогодняя ёлка
Raclette|Раклет
Wunderkerze|Бенгальский огонь
Countdown|Обратный отсчёт
Konfetti|Конфетти
Karaoke|Караоке
Hochzeitstorte|Свадебный торт
Brautstrauß|Букет невесты
Schwiegermutter|Тёща
Geburtstagskerzen|Свечи на торте
Luftballon|Воздушный шарик
Väterchen Frost|Дед Мороз
Adventskalender|Адвент-календарь
Plätzchen|Рождественское печенье
Peinliches Familienfoto|Неловкое семейное фото
Tombola|Лотерея на празднике
Überraschungsparty|Вечеринка-сюрприз
Tischrede|Тост
Schrottwichteln|Обмен ненужными подарками
Polonaise|Танец паровозиком
Luftschlangen|Серпантин`)],
essen:["Essen","Еда",zeilen(`
Pelmeni|Пельмени
Borschtsch|Борщ
Döner|Донер
Currywurst|Колбаска карри
Brezel|Брецель
Schaschlik|Шашлык
Sauerkraut|Квашеная капуста
Spaghetti|Спагетти
Sushi|Суши
Kaviar|Икра
Wassermelone|Арбуз
Knoblauch|Чеснок
Spiegelei|Яичница
Popcorn|Попкорн
Honig|Мёд
Pfannkuchen|Блины
Hering im Pelzmantel|Селёдка под шубой
Zuckerwatte|Сахарная вата
Saure Gurken|Солёные огурцы
Fischstäbchen|Рыбные палочки
Ananas|Ананас
Käsefondue|Сырное фондю
Kaugummi|Жвачка
Schnitzel|Шницель
Zwiebel|Лук`)],
alltag:["Alltag","Быт",zeilen(`
Staubsauger|Пылесос
Schnarchen|Храп
Steuererklärung|Налоговая декларация
Einzelne Socke|Носок без пары
Fernbedienung|Пульт от телевизора
Wecker|Будильник
Klopapier|Туалетная бумага
Sonntagsspaziergang|Воскресная прогулка
Zahnarzt|Зубной врач
Stau auf der Autobahn|Пробка на автобане
IKEA-Regal|Полка из ИКЕА
WhatsApp-Gruppe der Familie|Семейный чат в WhatsApp
Mülltrennung|Сортировка мусора
Diät|Диета
Bügeleisen|Утюг
Rasenmäher|Газонокосилка
Passwort vergessen|Забытый пароль
Waage im Bad|Весы в ванной
Elternabend|Родительское собрание
Mittagsschlaf|Дневной сон
Regenschirm|Зонт
Handy-Akku leer|Севшая батарейка телефона
Sockenschublade|Ящик с носками
Blitzer|Камера на дороге
Hausschuhe|Тапочки`)],
orte:["Orte","Места",zeilen(`
Sauna|Баня
Flughafen|Аэропорт
Friseur|Парикмахерская
Zoo|Зоопарк
Schrebergarten|Дача
Baumarkt|Строительный магазин
Aufzug|Лифт
Wartezimmer|Очередь у врача
Schwimmbad|Бассейн
Campingplatz|Кемпинг
Gefängnis|Тюрьма
Raumstation|Космическая станция
Kreuzfahrtschiff|Круизный лайнер
Bibliothek|Библиотека
Tankstelle|Заправка
Fitnessstudio|Фитнес-клуб
Flohmarkt|Блошиный рынок
Geisterbahn|Комната страха
Standesamt|ЗАГС
Leuchtturm|Маяк
Kirche|Церковь
Wüste|Пустыня
Bauernhof|Ферма
Autowaschanlage|Автомойка
Zirkus|Цирк`)],
wer:["Leute und Tiere","Люди и звери",zeilen(`
Zahnfee|Зубная фея
Pinguin|Пингвин
Polizist|Полицейский
Astronaut|Космонавт
Faultier|Ленивец
Oma|Бабушка
Fahrlehrer|Инструктор по вождению
Papagei|Попугай
Zauberer|Фокусник
Hamster|Хомяк
Baby|Младенец
Schiedsrichter|Футбольный судья
Kamel|Верблюд
Clown|Клоун
Nachbar mit Bohrmaschine|Сосед с дрелью
Mücke|Комар
Bräutigam|Жених
Hahn|Петух
Schornsteinfeger|Трубочист
Pirat|Пират
Elefant|Слон
Baba Jaga|Баба-Яга
Hausmeister|Завхоз
Igel|Ёж
Dirigent|Дирижёр`)]},
q:zeilen(`
hätte auf der Arche als Erster gefragt, wann es Essen gibt?|первым спросил бы на ковчеге, когда будут кормить?
hätte beim Turmbau zu Babel die Baustelle geleitet?|руководил бы стройкой Вавилонской башни?
hätte sich wie Lots Frau garantiert umgedreht?|точно обернулся бы, как жена Лота?
wäre beim Auszug aus Ägypten zu spät gekommen, weil etwas zu Hause vergessen wurde?|опоздал бы на исход из Египта, потому что забыл что-то дома?
hätte sich nach 40 Jahren Manna am lautesten beschwert?|громче всех жаловался бы после 40 лет манны?
hätte Goliat einfach totgequatscht?|просто заговорил бы Голиафа до полусмерти?
wäre bei der langen Predigt des Paulus als Erster eingeschlafen?|первым уснул бы на длинной проповеди Павла?
hätte im Garten Eden schon am ersten Tag die Frucht probiert?|попробовал бы плод в Эдемском саду уже в первый день?
hätte sich in der Löwengrube mit den Löwen angefreundet?|подружился бы со львами во рву?
hätte Mose nach dem Weg gefragt und es dann doch besser gewusst?|спросил бы у Моисея дорогу, а потом заявил, что знает лучше?
hätte bei der Speisung der Fünftausend noch die Reste eingepackt?|собрал бы остатки с собой после насыщения пяти тысяч?
würde wie Zachäus für bessere Sicht auf einen Baum klettern?|залез бы на дерево, как Закхей, чтобы лучше видеть?
hätte auf der Arche heimlich ein Haustier zu viel mitgenommen?|тайком провёл бы на ковчег лишнего питомца?
würde an einem Tag alle Zehn Gebote auswendig lernen?|выучил бы все десять заповедей за один день?
schläft heute vor Mitternacht ein?|уснёт сегодня до полуночи?
hat seine Vorsätze am 2. Januar schon vergessen?|забудет свои новогодние обещания уже 2 января?
isst am 1. Januar die Reste direkt aus der Schüssel?|1 января будет доедать салат прямо из миски?
erzählt dieselbe Geschichte jedes Jahr wieder?|каждый год рассказывает одну и ту же историю?
würde im Lotto gewinnen und den Schein verlieren?|выиграл бы в лотерею и потерял билет?
kommt zu spät und sagt: „Ich bin gleich da“, obwohl er noch duscht?|пишет «уже подъезжаю», а сам ещё в душе?
würde in einem Horrorfilm als Erster nachsehen, was das für ein Geräusch war?|в фильме ужасов первым пошёл бы проверить, что там за шум?
würde eine Woche ohne Handy nicht überstehen?|не выдержал бы и недели без телефона?
redet mit Tieren wie mit Menschen?|разговаривает с животными как с людьми?
hat die meisten ungelesenen Nachrichten?|накопил больше всех непрочитанных сообщений?
würde auf einer einsamen Insel nach einem Tag Bürgermeister sein?|на необитаемом острове через день стал бы мэром?
lacht über die eigenen Witze am lautesten?|громче всех смеётся над своими же шутками?
verläuft sich trotz Navi?|заблудится даже с навигатором?
gibt vor, zuzuhören, und denkt dabei ans Essen?|делает вид, что слушает, а сам думает о еде?
würde bei einer Quizshow die Million gewinnen?|выиграл бы миллион в телевикторине?
würde bei der ersten Frage der Quizshow rausfliegen?|вылетел бы из телевикторины на первом вопросе?
könnte am besten einen Bankraub planen und würde dann den Ausweis dort liegen lassen?|идеально спланировал бы ограбление банка и забыл там паспорт?
würde als Erster auf der Tanzfläche stehen?|первым выйдет танцевать?
weint bei Zeichentrickfilmen?|плачет над мультфильмами?
sucht die Brille, die auf dem Kopf sitzt?|ищет очки, которые у него на голове?
kauft ein Fitnessgerät und hängt Wäsche darauf?|купит тренажёр и будет сушить на нём бельё?
würde einem Außerirdischen als Erstes etwas zu essen anbieten?|первым делом накормил бы инопланетянина?
verrät jede Überraschung aus Versehen?|нечаянно выдаст любой сюрприз?
hat für alles eine Tüte mit Tüten?|хранит дома пакет с пакетами?
würde mit dem Navi streiten?|спорит с навигатором?
könnte im Zirkus auftreten?|мог бы выступать в цирке?
gibt am schnellsten Geld für Unsinn aus?|быстрее всех потратит деньги на ерунду?
feilscht sogar im Supermarkt?|торгуется даже в супермаркете?
würde als Spion nach fünf Minuten auffliegen?|как шпион провалился бы через пять минут?
hat heimlich Süßigkeiten versteckt?|прячет дома сладости от своих?
singt unter der Dusche ganze Konzerte?|даёт под душем целые концерты?
baut Möbel ohne Anleitung auf und behält Schrauben übrig?|собирает мебель без инструкции, а потом остаются лишние винты?
sagt „nur noch fünf Minuten“ und meint eine Stunde?|говорит «ещё пять минут», а имеет в виду час?
würde bei einer Zombie-Apokalypse am längsten überleben?|дольше всех продержится при нашествии зомби?
googelt jede Krankheit und hat sie dann?|гуглит любую болезнь и сразу находит её у себя?
wird mit 90 noch Achterbahn fahren?|и в 90 лет будет кататься на американских горках?
wird einmal berühmt, und zwar durch ein peinliches Video?|прославится благодаря нелепому видео?
hat immer recht, zumindest nach eigener Meinung?|всегда прав, по крайней мере по собственному мнению?
würde den letzten Keks teilen?|поделится последним печеньем?
nimmt den letzten Keks und beschuldigt jemand anderen?|съест последнее печенье и свалит на другого?
packt für zwei Tage drei Koffer?|берёт три чемодана на два дня?
gibt die besten Ratschläge, ohne sie selbst zu befolgen?|даёт лучшие советы, но сам им не следует?
könnte ein ganzes Dorf bekochen?|мог бы накормить целую деревню?
lässt sogar Wasser anbrennen?|и воду умудрится сжечь?
würde sich im Museum aus Versehen an ein Kunstwerk lehnen?|в музее нечаянно облокотится на экспонат?
wäre der strengste Lehrer?|был бы самым строгим учителем?
würde als König zuerst den Montag abschaffen?|став царём, первым делом отменил бы понедельники?
schreibt Einkaufslisten und lässt sie zu Hause liegen?|пишет список покупок и оставляет его дома?
kann am schlechtesten verlieren?|хуже всех умеет проигрывать?
blufft in diesem Spiel am besten?|лучше всех блефует в этой игре?`),
b:zeilen(`
1|Eine Eselin beschwert sich bei ihrem Besitzer darüber, dass er sie schlägt.|Ослица жалуется хозяину, что он её бьёт.|Bileams Eselin, 4. Mose 22|Валаамова ослица, Числа 22|1
1|Ein junger Mann schläft bei einer langen Predigt ein und fällt aus dem dritten Stock.|Юноша засыпает на длинной проповеди и падает с третьего этажа.|Eutychus bei der Predigt des Paulus, Apostelgeschichte 20. Er wurde wieder lebendig.|Евтих на проповеди Павла, Деяния 20. Его вернули к жизни.|1
1|Jemand bindet 300 Füchsen Fackeln an die Schwänze.|Некто привязывает факелы к хвостам 300 лисиц.|Simson, Richter 15|Самсон, Судей 15|2
1|Ein mächtiger König frisst Gras wie ein Ochse.|Могучий царь ест траву, как вол.|Nebukadnezar, Daniel 4|Навуходоносор, Даниил 4|2
1|Eine Steuer soll mit einer Münze aus einem Fischmaul bezahlt werden.|Подать велено заплатить монетой изо рта рыбы.|Jesus zu Petrus, Matthäus 17|Иисус говорит это Петру, Матфея 17|3
1|Ein König besitzt ein Bett aus Eisen, das etwa vier Meter lang ist.|У царя есть железная кровать длиной около четырёх метров.|König Og von Baschan, 5. Mose 3|Ог, царь Васанский, Второзаконие 3|3
1|Ein Königssohn bleibt mit dem Kopf in einem Baum hängen, während sein Maultier weiterläuft.|Царский сын застревает головой в ветвях дерева, а мул под ним убегает.|Absalom, 2. Samuel 18|Авессалом, 2 Царств 18|1
1|Ein König hat 700 Frauen und dazu 300 Nebenfrauen.|У царя было 700 жён и ещё 300 наложниц.|Salomo, 1. Könige 11|Соломон, 3 Царств 11|2
1|David spielt den Verrückten und lässt sich Speichel in den Bart laufen.|Давид притворяется безумным и пускает слюну по бороде.|Auf der Flucht beim König von Gat, 1. Samuel 21|Когда бежал к царю Гефскому, 1 Царств 21|2
1|Eine Magd freut sich so über Petrus, dass sie ihn vor der Tür stehen lässt.|Служанка так обрадовалась Петру, что забыла открыть ему дверь.|Rhode, Apostelgeschichte 12|Рода, Деяния 12|3
1|Ein junger Mann flieht nackt, weil man ihn an seinem Tuch festhält.|Юноша убегает нагим, потому что его схватили за покрывало.|Bei der Verhaftung von Jesus, Markus 14|При аресте Иисуса, Марка 14|3
1|Eine eiserne Axt schwimmt auf dem Wasser.|Железный топор всплывает в воде.|Ein Wunder durch Elisa, 2. Könige 6|Чудо через Елисея, 4 Царств 6|2
1|Besser auf einer Ecke des Daches wohnen als mit einer streitsüchtigen Frau im Haus.|Лучше жить в углу на кровле, чем со сварливою женою в доме.|Sprüche 21|Притчи 21|2
1|Ein Prophet isst eine Schriftrolle, und sie schmeckt süß wie Honig.|Пророк съедает свиток, и тот сладок, как мёд.|Hesekiel 3|Иезекииль 3|2
1|Raben bringen einem Propheten Brot und Fleisch.|Вороны приносят пророку хлеб и мясо.|Elia am Bach Krit, 1. Könige 17|Илия у потока Хораф, 3 Царств 17|2
1|Ein Prophet macht sich lustig: Vielleicht schläft euer Gott ja gerade.|Пророк насмехается: может быть, ваш бог спит?|Elia zu den Propheten des Baal, 1. Könige 18|Илия пророкам Ваала, 3 Царств 18|2
1|Ein König kann nicht schlafen und lässt sich aus der Chronik vorlesen.|Царь не может уснуть и велит читать ему летопись.|Der Perserkönig im Buch Ester, Kapitel 6|Персидский царь, Есфирь 6|2
1|Goldene Mäuse werden als Opfergabe verschickt.|Золотых мышей отправляют в дар как жертву.|Von den Philistern, 1. Samuel 6|От филистимлян, 1 Царств 6|3
1|Die Schiffe eines Königs bringen Affen und Pfauen mit.|Корабли царя привозят обезьян и павлинов.|Salomo, 1. Könige 10|Соломон, 3 Царств 10|2
1|Eine Frau beschwert sich bei Jesus, dass ihre Schwester nicht im Haushalt hilft.|Женщина жалуется Иисусу, что сестра не помогает ей по хозяйству.|Marta über Maria, Lukas 10|Марфа о Марии, Луки 10|1
1|Ein Prophet ärgert sich so über eine vertrocknete Pflanze, dass er sterben will.|Пророк так расстроился из-за засохшего растения, что захотел умереть.|Jona 4|Иона 4|2
1|Wer nicht arbeiten will, soll auch nicht essen.|Кто не хочет трудиться, тот и не ешь.|2. Thessalonicher 3|2 Фессалоникийцам 3|1
1|Hochmut kommt vor dem Fall.|Погибели предшествует гордость.|Sprüche 16|Притчи 16|1
1|Trink nicht nur Wasser, sondern auch ein wenig Wein wegen deines Magens.|Пей не одну воду, но и немного вина ради желудка твоего.|Paulus an Timotheus, 1. Timotheus 5|Павел Тимофею, 1 Тимофею 5|2
1|Der Faule bleibt zu Hause und sagt: Draußen ist ein Löwe!|Ленивец сидит дома и говорит: на улице лев!|Sprüche 22|Притчи 22|2
1|Soldaten werden danach ausgesucht, wie sie Wasser trinken.|Воинов отбирают по тому, как они пьют воду.|Gideons 300 Männer, Richter 7|300 воинов Гедеона, Судей 7|2
1|Ein Bräutigam merkt erst am Morgen, dass er die falsche Schwester geheiratet hat.|Жених только утром понимает, что женился не на той сестре.|Jakob und Lea, 1. Mose 29|Иаков и Лия, Бытие 29|1
1|Ein Prophet wird als Kahlkopf verspottet, und dann kommen zwei Bärinnen.|Пророка дразнят плешивым, и тут выходят две медведицы.|Elisa, 2. Könige 2|Елисей, 4 Царств 2|2
0|Hilf dir selbst, dann hilft dir Gott.|На Бога надейся, а сам не плошай.|Nur ein Sprichwort, es steht nirgends in der Bibel.|Это просто пословица, в Библии её нет.|1
0|Eva pflückt einen Apfel.|Ева срывает яблоко.|In 1. Mose 3 steht nur „Frucht“. Welche, wird nicht gesagt.|В Бытии 3 сказано только «плод», а какой, не уточняется.|1
0|Die Weisen aus dem Morgenland heißen Caspar, Melchior und Balthasar.|Волхвов звали Каспар, Мельхиор и Бальтазар.|Matthäus 2 nennt weder Namen noch Anzahl, nur drei Geschenke.|В Матфея 2 нет ни имён, ни числа, только три дара.|2
0|Ochse und Esel stehen in der Weihnachtsgeschichte neben der Krippe.|В рассказе о Рождестве у яслей стоят вол и осёл.|Lukas 2 erwähnt nur die Krippe, keine Tiere im Stall.|В Луки 2 есть только ясли, животные у них не упомянуты.|2
0|Paulus fällt vor Damaskus vom Pferd.|Под Дамаском Павел падает с коня.|In Apostelgeschichte 9 fällt er zu Boden. Ein Pferd kommt nicht vor.|В Деяниях 9 он падает на землю, но коня там нет.|2
0|Delila schneidet Simson eigenhändig die Haare ab.|Далила собственноручно остригает Самсона.|Sie ruft einen Mann, der es macht, Richter 16.|Она позвала человека, который это сделал, Судей 16.|2
0|Geld ist die Wurzel allen Übels.|Деньги — корень всех зол.|Fast! In 1. Timotheus 6 steht: die Liebe zum Geld.|Почти! В 1 Тимофею 6 сказано: сребролюбие, то есть любовь к деньгам.|2
0|Lots Frau erstarrt zu Stein.|Жена Лота превращается в камень.|Zu einer Salzsäule, 1. Mose 19|В соляной столп, Бытие 19|1
0|Die Arche Noah landet auf dem Berg Sinai.|Ноев ковчег останавливается на горе Синай.|Auf dem Gebirge Ararat, 1. Mose 8|На горах Араратских, Бытие 8|2
0|Josef bekommt seinen besonderen Rock von seinen Brüdern geschenkt.|Братья дарят Иосифу его особую одежду.|Vom Vater Jakob, 1. Mose 37. Die Brüder waren neidisch.|Её подарил отец Иаков, Бытие 37. Братья завидовали.|1
0|Zachäus fällt vom Baum, direkt vor die Füße von Jesus.|Закхей падает с дерева прямо к ногам Иисуса.|Er steigt schnell herunter, Lukas 19. Gefallen ist er nicht.|Он поспешно слез, Луки 19. Падения не было.|1
0|Noah muss umkehren, weil er die Hühner vergessen hat.|Ною приходится вернуться, потому что он забыл кур.|Frei erfunden!|Чистая выдумка!|1
0|König David verliert eine Wette und geht drei Tage lang rückwärts.|Царь Давид проигрывает спор и три дня ходит задом наперёд.|Frei erfunden!|Чистая выдумка!|1
0|Petrus schnarcht im Boot so laut, dass die anderen ihn wecken.|Пётр так храпит в лодке, что его будят остальные.|Erfunden. Im Boot schlief Jesus, mitten im Sturm, Markus 4.|Выдумка. В лодке спал Иисус, прямо во время бури, Марка 4.|1
0|Morgenstund hat Gold im Mund.|Кто рано встаёт, тому Бог подаёт.|Nur ein Sprichwort.|Просто пословица.|1
0|Salomo lässt für seine Lieblingskatze einen kleinen Thron bauen.|Соломон велит сделать маленький трон для любимой кошки.|Frei erfunden!|Чистая выдумка!|1
0|Mose bekommt die Zehn Gebote auf drei Steintafeln, eine zerbricht unterwegs.|Моисей получает десять заповедей на трёх скрижалях, и одна разбивается по дороге.|Es waren zwei Tafeln, und Mose zerbrach beide, 2. Mose 32.|Скрижалей было две, и Моисей разбил обе, Исход 32.|3
0|Die Mauern von Jericho fallen nach drei Tagen.|Стены Иерихона падают через три дня.|Am siebten Tag, Josua 6|На седьмой день, Иисус Навин 6|2
0|Goliat fordert David zu einem Wettessen heraus.|Голиаф вызывает Давида на состязание, кто больше съест.|Frei erfunden!|Чистая выдумка!|1
0|Reden ist Silber, Schweigen ist Gold.|Слово — серебро, молчание — золото.|Nur ein Sprichwort. Ähnliche Gedanken stehen aber in den Sprüchen.|Просто пословица. Но похожие мысли есть в Притчах.|1
0|Methusalem wird genau 1000 Jahre alt.|Мафусаил прожил ровно 1000 лет.|Er wurde 969, 1. Mose 5.|Он прожил 969 лет, Бытие 5.|1
1|Lots Töchter machen ihren Vater betrunken und werden von ihm schwanger.|Дочери Лота напоили отца и забеременели от него.|1. Mose 19|Бытие 19|2
1|Juda schläft mit seiner Schwiegertochter, weil er sie für eine Prostituierte hält.|Иуда спит со своей невесткой, приняв её за блудницу.|Tamar hatte sich verschleiert, 1. Mose 38.|Фамарь закрыла лицо покрывалом, Бытие 38.|2
1|Abraham gibt seine Frau vor einem fremden König als seine Schwester aus.|Авраам выдаёт жену чужому царю за свою сестру.|1. Mose 20, und schon vorher in Ägypten, Kapitel 12|Бытие 20, а раньше ещё и в Египте, глава 12|2
1|Isaak macht denselben Fehler wie sein Vater und gibt seine Frau als Schwester aus.|Исаак повторяет ошибку отца и называет жену сестрой.|Rebekka, 1. Mose 26|Ревекка, Бытие 26|3
1|Rahel sitzt auf gestohlenen Götzenbildern und entschuldigt sich mit ihrer Monatsblutung.|Рахиль сидит на украденных идолах и ссылается на обычное женское.|1. Mose 31. Ihr Vater Laban fand sie nicht.|Бытие 31. Её отец Лаван их так и не нашёл.|3
1|Lea kauft sich eine Nacht mit ihrem eigenen Mann und bezahlt mit Alraunen.|Лия покупает ночь с собственным мужем и платит мандрагорами.|Sie gab sie ihrer Schwester Rahel, 1. Mose 30.|Она отдала их сестре Рахили, Бытие 30.|3
1|Onan muss sterben, weil er seinem toten Bruder keine Nachkommen verschaffen will.|Онан умирает, потому что не хочет дать потомство умершему брату.|1. Mose 38|Бытие 38|3
1|Eine Frau beschneidet ihren Sohn unterwegs mit einem scharfen Stein.|Женщина в дороге обрезает сына каменным ножом.|Zippora, die Frau des Mose, 2. Mose 4|Сепфора, жена Моисея, Исход 4|3
1|David bezahlt für seine Braut mit 200 Vorhäuten von Philistern.|Давид платит за невесту двумястами краеобрезаний филистимлян.|Saul hatte 100 verlangt, 1. Samuel 18.|Саул требовал сто, 1 Царств 18.|2
1|König Saul geht in einer Höhle auf die Toilette und merkt nicht, dass David darin sitzt.|Царь Саул заходит в пещеру по нужде и не замечает, что там сидит Давид.|David schneidet ihm heimlich ein Stück vom Mantel ab, 1. Samuel 24.|Давид тайком отрезает край его одежды, 1 Царств 24.|2
1|David sieht vom Dach aus eine schöne Frau beim Baden.|Давид с крыши видит, как купается красивая женщина.|Batseba, 2. Samuel 11|Вирсавия, 2 Царств 11|1
1|Ein Soldat überbringt ahnungslos den Brief mit seinem eigenen Todesurteil.|Воин сам, не зная того, несёт письмо со своим смертным приговором.|Uria, der Mann von Batseba, 2. Samuel 11|Урия, муж Вирсавии, 2 Царств 11|2
1|Ein Königssohn lässt sich einmal im Jahr die Haare schneiden, und man wiegt sie.|Царский сын стрижётся раз в год, и его волосы взвешивают.|Absalom, 200 Schekel, 2. Samuel 14|Авессалом, двести сиклей, 2 Царств 14|3
1|Dem alten König David wird eine junge Frau ins Bett gelegt, um ihn zu wärmen.|Старому царю Давиду приводят молодую девушку, чтобы она его согревала.|Abischag. Er berührte sie nicht, 1. Könige 1.|Ависага. Царь не познал её, 3 Царств 1.|2
1|Gott befiehlt einem Propheten, eine Hure zu heiraten.|Бог велит пророку жениться на блуднице.|Hosea 1|Осия 1|2
1|Ein Prophet läuft drei Jahre lang nackt und barfuß herum.|Пророк три года ходит нагим и босым.|Jesaja, als Zeichen gegen Ägypten, Jesaja 20|Исаия, как знамение о Египте, Исаия 20|3
1|Ein Prophet soll sein Brot auf Menschenkot backen und handelt Kuhmist aus.|Пророку велено печь хлеб на человеческом кале, но он выпрашивает коровий помёт.|Hesekiel 4|Иезекииль 4|3
1|Ein Prophet soll 390 Tage lang auf seiner linken Seite liegen.|Пророк должен 390 дней лежать на левом боку.|Hesekiel 4, danach noch 40 Tage auf der rechten|Иезекииль 4, а потом ещё 40 дней на правом|3
1|König Saul besucht verkleidet eine Totenbeschwörerin.|Царь Саул, переодевшись, идёт к волшебнице, вызывающей мёртвых.|In En-Dor, 1. Samuel 28|В Аэндоре, 1 Царств 28|2
1|Ein Heerführer gelobt, zu opfern, was ihm zuerst aus der Haustür entgegenkommt. Es ist seine Tochter.|Военачальник клянётся принести в жертву то, что первым выйдет из ворот. Выходит его дочь.|Jeftah, Richter 11|Иеффай, Судей 11|2
1|Simson erschlägt tausend Mann mit dem Kieferknochen eines Esels.|Самсон убивает тысячу человек ослиной челюстью.|Richter 15|Судей 15|1
1|Simson isst Honig aus einem toten Löwen.|Самсон ест мёд из трупа льва.|Richter 14|Судей 14|2
1|Ein Mann erschlägt 600 Philister mit einem Ochsenstecken.|Один человек побил 600 филистимлян воловьим рожном.|Schamgar, Richter 3|Самегар, Судей 3|3
1|Ein tödlich Verletzter lässt sich schnell noch erstechen, damit niemand sagt, eine Frau habe ihn getötet.|Смертельно раненный просит добить его, чтобы не сказали, что его убила женщина.|Abimelech, ein Mühlstein hatte ihn getroffen, Richter 9.|Авимелех, на него сбросили жёрнов, Судей 9.|3
1|Ein König hat 70 anderen Königen Daumen und große Zehen abhacken lassen.|Царь велел отрубить большие пальцы рук и ног семидесяти царям.|Adoni-Besek. Dann geschah ihm dasselbe, Richter 1.|Адони-Везек. Потом с ним сделали то же, Судей 1.|3
1|Ein Priester durchbohrt ein Paar im Zelt mit einem einzigen Speer.|Священник пронзает пару в шатре одним копьём.|Pinhas, 4. Mose 25|Финеес, Числа 25|3
1|Die Schwester von Mose wird für ihr Gerede mit Aussatz bestraft.|Сестра Моисея за свои упрёки наказана проказой.|Mirjam, 4. Mose 12. Nach sieben Tagen durfte sie zurück ins Lager.|Мариам, Числа 12. Через семь дней она вернулась в стан.|2
1|Mose darf das versprochene Land nur von Weitem sehen.|Моисей видит обетованную землю только издали.|5. Mose 34|Второзаконие 34|1
1|Zwei Söhne Aarons bringen fremdes Feuer dar und werden selbst vom Feuer verzehrt.|Два сына Аарона приносят чуждый огонь, и огонь сжигает их самих.|Nadab und Abihu, 3. Mose 10|Надав и Авиуд, Левит 10|3
1|Ein Mann will die Bundeslade nur festhalten, weil die Rinder stolpern, und stirbt sofort.|Человек хочет лишь поддержать ковчег завета, когда волы наклонили его, и тут же умирает.|Usa, 2. Samuel 6|Оза, 2 Царств 6|2
1|Siebzig abgeschlagene Köpfe von Königssöhnen werden in Körben verschickt.|Семьдесят отрубленных голов царских сыновей присылают в корзинах.|Die Söhne Ahabs, 2. Könige 10|Сыновья Ахава, 4 Царств 10|3
1|Von einer Königin bleiben nur Schädel, Füße und Hände übrig, den Rest fressen Hunde.|От царицы остаются только череп, ноги и кисти рук, остальное съели псы.|Isebel, 2. Könige 9|Иезавель, 4 Царств 9|2
1|Ein todkranker König weint, und Gott schenkt ihm 15 weitere Jahre.|Смертельно больной царь плачет, и Бог даёт ему ещё 15 лет.|Hiskia, 2. Könige 20|Езекия, 4 Царств 20|2
1|Als Zeichen für einen König wandert der Schatten zehn Stufen zurück.|Как знамение для царя тень возвращается на десять ступеней назад.|Für Hiskia, 2. Könige 20|Для Езекии, 4 Царств 20|3
1|Ein Engel tötet in einer Nacht 185 000 Soldaten.|Ангел за одну ночь поражает 185 000 воинов.|Im Lager der Assyrer, 2. Könige 19|В стане Ассирийском, 4 Царств 19|3
1|Ein Prophet läuft zu Fuß vor dem Wagen des Königs her, bis in die nächste Stadt.|Пророк бежит впереди царской колесницы до самого города.|Elia vor Ahab bis Jesreel, 1. Könige 18|Илия перед Ахавом до Изрееля, 3 Царств 18|3
1|Priester ritzen sich mit Messern blutig, damit ihr Gott endlich antwortet.|Жрецы колют себя ножами до крови, чтобы их бог наконец ответил.|Die Propheten des Baal, 1. Könige 18|Пророки Ваала, 3 Царств 18|2
1|Die Sonne bleibt mitten am Himmel stehen, bis eine Schlacht gewonnen ist.|Солнце останавливается среди неба, пока не выиграна битва.|Auf das Gebet von Josua, Josua 10|По молитве Иисуса Навина, Иисус Навин 10|2
1|Im Stammbaum von Jesus steht der Name Rahab.|В родословии Иисуса есть имя Рахав.|Matthäus 1. Meist wird sie für die Prostituierte aus Jericho gehalten.|Матфея 1. Обычно считается, что это блудница из Иерихона.|2
1|Ein Mann wird gesteinigt, nachdem er einen Mantel, Silber und Gold im Zelt vergraben hat.|Человека побили камнями: он закопал в шатре одежду, серебро и золото.|Achan, Josua 7|Ахан, Иисус Навин 7|3
1|Sara lacht, als sie hört, dass sie im hohen Alter noch ein Kind bekommt.|Сарра смеётся, услышав, что в старости родит ребёнка.|1. Mose 18|Бытие 18|1
1|Adam wird 930 Jahre alt.|Адам прожил 930 лет.|1. Mose 5|Бытие 5|3
1|Ein Mann verschwindet von der Erde, ohne dass von seinem Tod berichtet wird, weil Gott ihn zu sich nimmt.|Человек исчезает с земли, и о его смерти не сказано: Бог взял его.|Henoch, 1. Mose 5|Енох, Бытие 5|2
1|Noah ist 600 Jahre alt, als die Flut kommt.|Ною 600 лет, когда начинается потоп.|1. Mose 7|Бытие 7|2
1|Von den reinen Tieren soll Noah mehr mitnehmen als nur ein Paar.|Чистых животных Ной должен взять больше одной пары.|Je sieben, 1. Mose 7|По семи, Бытие 7|2
1|Die Arche hat drei Stockwerke.|В ковчеге три яруса.|1. Mose 6|Бытие 6|2
1|Göttersöhne nehmen sich Menschentöchter zu Frauen, und es gibt Riesen auf der Erde.|Сыны Божии берут в жёны дочерей человеческих, и на земле живут исполины.|1. Mose 6|Бытие 6|2
1|Jakob ringt eine ganze Nacht und hinkt danach.|Иаков борется всю ночь и потом хромает.|1. Mose 32|Бытие 32|1
1|Ein Baby kommt rötlich und am ganzen Körper behaart zur Welt.|Младенец рождается красным и весь покрыт волосами.|Esau, 1. Mose 25|Исав, Бытие 25|2
1|Josef wird von seinen Brüdern für 20 Silberstücke verkauft.|Братья продают Иосифа за 20 сребреников.|1. Mose 37. Die 30 gehören zu Judas.|Бытие 37. А 30 сребреников были у Иуды.|2
1|Mose erschlägt einen Ägypter und verscharrt ihn im Sand.|Моисей убивает египтянина и прячет его в песке.|2. Mose 2|Исход 2|1
1|Ein Stab verschlingt die Stäbe der anderen.|Один жезл поглощает жезлы других.|Aarons Stab, als Schlange vor dem Pharao, 2. Mose 7|Жезл Аарона, ставший змеем перед фараоном, Исход 7|2
1|Manna schmeckt wie Honigkuchen.|Манна на вкус как лепёшка с мёдом.|2. Mose 16|Исход 16|2
1|Jesus verflucht einen Feigenbaum, der keine Früchte hat.|Иисус проклинает смоковницу, на которой нет плодов.|Markus 11|Марка 11|2
1|Etwa 2000 Schweine stürzen sich ins Wasser und ertrinken.|Около 2000 свиней бросаются в воду и тонут.|Markus 5|Марка 5|2
1|Die Angehörigen von Jesus wollen ihn holen, weil sie meinen, er sei von Sinnen.|Близкие Иисуса хотят забрать его, считая, что он вышел из себя.|Markus 3|Марка 3|3
1|Jesus heilt einen Blinden mit einem Brei aus Speichel und Erde.|Иисус исцеляет слепого смесью из слюны и земли.|Johannes 9|Иоанна 9|2
1|Ein Blinder sieht nach der ersten Berührung Menschen, die wie Bäume aussehen.|После первого прикосновения слепой видит людей, похожих на деревья.|Jesus legt ihm noch einmal die Hände auf, Markus 8.|Иисус ещё раз возлагает на него руки, Марка 8.|3
1|Bei einem Fischzug werden genau 153 große Fische gezählt.|После улова насчитали ровно 153 большие рыбы.|Johannes 21|Иоанна 21|2
1|Petrus haut einem Mann das Ohr ab.|Пётр отсекает человеку ухо.|Malchus, dem Knecht des Hohenpriesters, Johannes 18|Малху, рабу первосвященника, Иоанна 18|1
1|Petrus hatte eine Schwiegermutter.|У Петра была тёща.|Jesus heilte sie vom Fieber, Markus 1.|Иисус исцелил её от горячки, Марка 1.|1
1|Nach dem Tod von Jesus öffnen sich Gräber, und Verstorbene erscheinen vielen in der Stadt.|После смерти Иисуса открываются гробы, и умершие являются многим в городе.|Matthäus 27|Матфея 27|3
1|Die Frau des Pilatus hat wegen Jesus schlecht geträumt.|Жене Пилата приснился тяжёлый сон об Иисусе.|Matthäus 27|Матфея 27|2
1|Ein König wird von Würmern zerfressen.|Царя изъели черви.|Herodes Agrippa, Apostelgeschichte 12|Ирод Агриппа, Деяния 12|3
1|Ein Ehepaar lügt beim Spenden, und beide fallen tot um.|Супруги солгали о пожертвовании, и оба упали замертво.|Hananias und Saphira, Apostelgeschichte 5|Анания и Сапфира, Деяния 5|2
1|Paulus wird von einer Giftschlange gebissen, und nichts passiert.|Павла кусает ядовитая змея, и ничего не происходит.|Auf Malta, Apostelgeschichte 28|На Мелите (Мальте), Деяния 28|2
1|Paulus und Barnabas werden für griechische Götter gehalten.|Павла и Варнаву принимают за греческих богов.|Für Zeus und Hermes, Apostelgeschichte 14|За Зевса и Гермеса, Деяния 14|3
1|Kranke werden gesund, weil man ihnen Tücher von Paulus auflegt.|Больные выздоравливают, когда на них кладут платки Павла.|Apostelgeschichte 19|Деяния 19|3
1|Sieben Brüder wollen einen bösen Geist austreiben und fliehen am Ende nackt und verwundet.|Семь братьев хотят изгнать злого духа, а потом убегают нагими и избитыми.|Die Söhne des Skevas, Apostelgeschichte 19|Сыновья Скевы, Деяния 19|3
1|Paulus schreibt über seine Gegner, sie sollten sich doch gleich ganz verschneiden lassen.|Павел пишет о противниках: пусть бы они совсем себя оскопили.|Im Streit um die Beschneidung, Galater 5. Ältere Übersetzungen drücken es milder aus.|В споре об обрезании, Галатам 5. Синодальный перевод говорит мягче: «удалены были».|3
1|Im Neuen Testament steht: Die Kreter sind immer Lügner.|В Новом Завете написано: критяне всегда лжецы.|Paulus zitiert einen ihrer eigenen Leute, Titus 1.|Павел приводит слова одного из них самих, Титу 1.|3
1|Ein Evangelist hat vier unverheiratete Töchter, die prophetisch reden.|У одного благовестника четыре незамужние дочери, и все пророчествуют.|Philippus, Apostelgeschichte 21|Филипп, Деяния 21|3
1|Ein Erzengel streitet mit dem Teufel um die Leiche von Mose.|Архангел спорит с дьяволом о теле Моисея.|Michael, Judas 9|Михаил, Иуды 9|3
1|Eheleute sollen sich einander nicht entziehen, außer für kurze Zeit zum Gebet.|Супруги не должны уклоняться друг от друга, разве что на время, для молитвы.|1. Korinther 7|1 Коринфянам 7|2
1|Ein Verliebter vergleicht die Brüste seiner Braut mit zwei jungen Gazellen.|Влюблённый сравнивает груди невесты с двумя молодыми сернами.|Hoheslied 4|Песнь Песней 4|2
1|Ein frisch verheirateter Mann soll ein Jahr lang nicht in den Krieg ziehen, damit er seine Frau erfreut.|Молодожён целый год не идёт на войну, чтобы радовать свою жену.|5. Mose 24|Второзаконие 24|2
1|Es gibt ein Gesetz für den Fall, dass eine Frau bei einer Schlägerei dem Gegner ihres Mannes an die Scham greift.|Есть закон на случай, если жена в драке схватит противника мужа за срамной уд.|Ihr sollte die Hand abgehauen werden, 5. Mose 25.|Ей полагалось отсечь руку, Второзаконие 25.|3
1|Soldaten sollen eine kleine Schaufel dabeihaben, um ihr Geschäft zu vergraben.|Воины должны носить лопатку, чтобы закапывать свою нужду.|5. Mose 23|Второзаконие 23|3
1|Kleidung aus zwei verschiedenen Fasern ist im Gesetz verboten.|Закон запрещает одежду из двух разных нитей.|3. Mose 19|Левит 19|2
1|Heuschrecken dürfen nach dem Gesetz des Mose gegessen werden.|По закону Моисея саранчу есть можно.|3. Mose 11|Левит 11|2
1|Die Fledermaus steht in der Bibel in einer Liste von Vögeln.|Летучая мышь стоит в Библии в списке птиц.|3. Mose 11, unter den Tieren, die man nicht essen soll|Левит 11, среди тех, кого нельзя есть|3
1|Auf Ehebruch steht im Gesetz des Mose für beide die Todesstrafe.|За прелюбодеяние закон Моисея требует смерти для обоих.|3. Mose 20|Левит 20|2
1|Junge Frauen werden zwölf Monate lang mit Ölen gepflegt, bevor sie zum König dürfen.|Девушек двенадцать месяцев натирают маслами, прежде чем привести к царю.|Ester 2|Есфирь 2|2
1|Ein Minister wird an dem Galgen aufgehängt, den er für einen anderen gebaut hat.|Вельможу вешают на виселице, которую он приготовил для другого.|Haman, Ester 7|Аман, Есфирь 7|2
1|Die Frau eines Leidenden rät ihm: Sag dich von Gott los und stirb!|Жена страдальца советует ему: похули Бога и умри!|Die Frau von Hiob, Hiob 2|Жена Иова, Иов 2|2
1|Hiob klagt, dass sein Atem seine Frau anwidert.|Иов жалуется, что его дыхание противно жене.|Hiob 19|Иов 19|3
1|Eine Hand ohne Körper schreibt bei einem Festmahl an die Wand.|На пиру рука без тела пишет на стене.|Bei König Belsazar, Daniel 5|У царя Валтасара, Даниил 5|1
1|Ein Narr, der seine Dummheit wiederholt, ist wie ein Hund, der zu seinem Erbrochenen zurückkehrt.|Глупый, повторяющий свою глупость, как пёс, возвращающийся на блевотину.|Sprüche 26|Притчи 26|2
1|Gebt starkes Getränk dem, der am Ende ist, damit er sein Elend vergisst.|Дайте крепкий напиток погибающему, чтобы он забыл своё страдание.|Sprüche 31|Притчи 31|3
1|In einer frühen Gemeinde sind manche beim Abendmahl betrunken, während andere hungern.|В одной ранней общине на вечере Господней одни голодны, а другие пьяны.|Paulus schimpft darüber, 1. Korinther 11.|Павел ругает за это, 1 Коринфянам 11.|3
1|Ein Stern mit dem Namen Wermut macht das Wasser bitter.|Звезда по имени Полынь делает воду горькой.|Offenbarung 8|Откровение 8|2
1|Die Zahl 666 ist die Zahl des Tieres.|Число 666 — это число зверя.|Offenbarung 13|Откровение 13|1
1|Eine Schönheit ohne Anstand ist wie ein goldener Ring im Rüssel eines Schweins.|Красивая, но безрассудная женщина — как золотое кольцо в носу у свиньи.|Sprüche 11|Притчи 11|2
1|Zwei Frauen streiten vor dem König um ein Baby, und beide sind Prostituierte.|Две женщины спорят перед царём о младенце, и обе они блудницы.|Vor Salomo, 1. Könige 3|Перед Соломоном, 3 Царств 3|3
0|Gott bestraft Lots Töchter mit Unfruchtbarkeit.|Бог наказывает дочерей Лота бесплодием.|Beide bekommen einen Sohn, Moab und Ben-Ammi, 1. Mose 19. Eine Strafe wird dort nicht erzählt.|Обе рожают сыновей, Моава и Бен-Амми, Бытие 19. О наказании там не сказано.|3
0|Lot plant die Nacht mit seinen Töchtern selbst und wird dafür gesteinigt.|Лот сам задумал ночь с дочерьми, и за это его побили камнями.|Der Plan kam von den Töchtern, und Lot merkte nichts, 1. Mose 19.|План придумали дочери, а Лот ничего не заметил, Бытие 19.|2
0|Bei der Sintflut regnet es 100 Tage und 100 Nächte.|Во время потопа дождь идёт 100 дней и 100 ночей.|40 Tage und 40 Nächte, 1. Mose 7|40 дней и 40 ночей, Бытие 7|1
0|Adam und Eva haben nur zwei Kinder: Kain und Abel.|У Адама и Евы только двое детей: Каин и Авель.|Später kommt Set dazu und noch weitere Söhne und Töchter, 1. Mose 4 und 5.|Потом родился Сиф, а также другие сыновья и дочери, Бытие 4 и 5.|2
0|Judas bekommt für seinen Verrat 50 Silberstücke.|За предательство Иуда получает 50 сребреников.|30, Matthäus 26|30, Матфея 26|1
0|Petrus verleugnet Jesus fünfmal.|Пётр отрекается от Иисуса пять раз.|Dreimal, Matthäus 26|Три раза, Матфея 26|1
0|Daniel wird in einen glühenden Ofen geworfen.|Даниила бросают в раскалённую печь.|Das waren seine drei Freunde, Daniel 3. Er kam zu den Löwen.|Это были трое его друзей, Даниил 3. А он попал ко львам.|1
0|Jona macht sich sofort gehorsam auf den Weg nach Ninive.|Иона сразу послушно отправляется в Ниневию.|Er flieht mit dem Schiff nach Tarsis, Jona 1.|Он бежит на корабле в Фарсис, Иона 1.|1
0|Lazarus liegt einen Tag im Grab, bevor Jesus ihn auferweckt.|Лазарь лежит в гробу один день, прежде чем Иисус воскрешает его.|Vier Tage, Johannes 11|Четыре дня, Иоанна 11|1
0|Die Frau des Pharao findet Mose im Körbchen.|Моисея в корзинке находит жена фараона.|Es war seine Tochter, 2. Mose 2.|Это была его дочь, Исход 2.|1
0|Die erste ägyptische Plage sind die Frösche.|Первая казнь египетская — жабы.|Zuerst wurde das Wasser zu Blut, 2. Mose 7.|Сначала вода превратилась в кровь, Исход 7.|2
0|Paulus gehört zu den zwölf Jüngern, die mit Jesus unterwegs sind.|Павел — один из двенадцати учеников, ходивших с Иисусом.|Er steht nicht in der Liste, Matthäus 10. Er kam erst nach der Auferstehung dazu.|В списке его нет, Матфея 10. Он уверовал уже после воскресения.|1
0|König David baut den ersten Tempel in Jerusalem.|Первый храм в Иерусалиме строит царь Давид.|Sein Sohn Salomo, 1. Könige 6|Его сын Соломон, 3 Царств 6|1
0|Salomo wünscht sich von Gott ein langes Leben und Reichtum.|Соломон просит у Бога долгой жизни и богатства.|Er bittet um ein verständiges Herz, 1. Könige 3.|Он просит разумное сердце, 3 Царств 3.|1
0|Der Bau von Salomos Tempel dauert 40 Jahre.|Храм Соломона строят 40 лет.|Sieben Jahre, 1. Könige 6. An seinem Palast baute er 13.|Семь лет, 3 Царств 6. А свой дворец он строил 13.|3
0|Elia stirbt alt und satt an Tagen in seinem Bett.|Илия умирает в старости в своей постели.|Er fährt im Sturm zum Himmel, 2. Könige 2.|Он вознёсся в вихре на небо, 4 Царств 2.|1
0|Elisa wünscht sich von Elia die Hälfte seines Geistes.|Елисей просит у Илии половину его духа.|Den doppelten Anteil, 2. Könige 2|Вдвойне, 4 Царств 2|3
0|Der aussätzige Naaman muss siebenmal im Nil baden.|Прокажённый Нееман должен семь раз окунуться в Нил.|Im Jordan, 2. Könige 5|В Иордан, 4 Царств 5|2
0|Mose stirbt mit genau 100 Jahren.|Моисей умирает ровно в 100 лет.|Mit 120, 5. Mose 34|В 120 лет, Второзаконие 34|2
0|Alle zwölf Kundschafter wollen das Land sofort erobern.|Все двенадцать разведчиков хотят сразу завоевать землю.|Nur Josua und Kaleb machen Mut, 4. Mose 14.|Народ ободряют только Иисус Навин и Халев, Числа 14.|2
0|Bileams Eselin bleibt stehen, weil eine Schlange auf dem Weg liegt.|Валаамова ослица останавливается, потому что на дороге змея.|Sie sieht den Engel mit gezücktem Schwert, 4. Mose 22.|Она видит Ангела с обнажённым мечом, Числа 22.|2
0|In der Bibel steht, dass Kain seinen Bruder mit einem Stein erschlägt.|В Библии сказано, что Каин убил брата камнем.|Womit, wird nicht gesagt, 1. Mose 4.|Чем именно, не сказано, Бытие 4.|2
0|Kain bekommt ein Zeichen, damit ihn jeder töten darf.|Каин получает знак, чтобы каждый мог его убить.|Im Gegenteil: Es soll ihn schützen, 1. Mose 4.|Наоборот: знак его защищает, Бытие 4.|2
0|Abraham ist bei der Geburt von Isaak 75 Jahre alt.|Аврааму 75 лет, когда рождается Исаак.|100, 1. Mose 21|100, Бытие 21|2
0|Jakob arbeitet insgesamt zehn Jahre, um Rahel zu bekommen.|Иаков работает за Рахиль всего десять лет.|Zweimal sieben Jahre, 1. Mose 29|Дважды по семь лет, Бытие 29|2
0|Benjamin ist ein Sohn von Lea.|Вениамин — сын Лии.|Von Rahel, die bei der Geburt starb, 1. Mose 35|Рахили, которая умерла при родах, Бытие 35|3
0|Josef kommt ins Gefängnis, weil er seinen Herrn bestohlen hat.|Иосиф попадает в темницу, потому что обокрал господина.|Die Frau Potifars beschuldigte ihn, sie bedrängt zu haben, 1. Mose 39.|Жена Потифара ложно обвинила его в домогательстве, Бытие 39.|1
0|Der Pharao träumt von sieben fetten und sieben mageren Kamelen.|Фараону снятся семь тучных и семь тощих верблюдов.|Kühe, 1. Mose 41|Коровы, Бытие 41|1
0|Ein Sturm lässt den Turm von Babel einstürzen.|Вавилонскую башню разрушает буря.|Gott verwirrt die Sprache, und die Leute hören auf zu bauen, 1. Mose 11.|Бог смешал языки, и люди перестали строить, Бытие 11.|2
0|Rahab versteckt die Kundschafter in einem Brunnen.|Рахав прячет разведчиков в колодце.|Auf dem Dach unter Flachsstängeln, Josua 2|На кровле под снопами льна, Иисус Навин 2|3
0|Gideon besiegt die Midianiter mit 32 000 Soldaten.|Гедеон побеждает мадианитян с 32 000 воинов.|So viele waren es am Anfang. Nur 300 durften bleiben, Richter 7.|Столько было вначале. Осталось только 300, Судей 7.|3
0|Debora ist die Frau eines Königs.|Девора — жена царя.|Sie ist Prophetin und Richterin, die Frau von Lappidot, Richter 4.|Она пророчица и судья, жена Лапидофа, Судей 4.|3
0|Rut stammt aus Bethlehem.|Руфь родом из Вифлеема.|Sie ist Moabiterin, Rut 1.|Она моавитянка, Руфь 1.|2
0|Boas jagt Rut weg, als sie nachts zu seinen Füßen liegt.|Вооз прогоняет Руфь, когда ночью находит её у своих ног.|Er segnet sie und lässt sie bis zum Morgen bleiben, Rut 3.|Он благословляет её и оставляет до утра, Руфь 3.|3
0|Hanna betet lange um ein Kind und bekommt David.|Анна долго молится о ребёнке и рождает Давида.|Samuel, 1. Samuel 1|Самуила, 1 Царств 1|2
0|David tötet König Saul in der letzten Schlacht.|Давид убивает царя Саула в последней битве.|Saul stürzt sich in sein eigenes Schwert, 1. Samuel 31.|Саул падает на собственный меч, 1 Царств 31.|2
0|David ist der jüngste von vier Brüdern.|Давид — младший из четырёх братьев.|Isai stellt Samuel sieben andere Söhne vor, bevor er David holt, 1. Samuel 16.|Иессей сначала показал Самуилу семерых других сыновей, 1 Царств 16.|3
0|Jonatans Sohn Mefi-Boschet ist blind.|Сын Ионафана Мемфивосфей слеп.|Er ist an beiden Füßen gelähmt, seine Amme ließ ihn auf der Flucht fallen, 2. Samuel 4.|Он хром на обе ноги: нянька уронила его при бегстве, 2 Царств 4.|3
0|König Rehabeam verspricht dem Volk weniger Lasten als sein Vater.|Царь Ровоам обещает народу более лёгкое иго, чем при отце.|Er droht mit noch mehr, 1. Könige 12. Da spaltet sich das Reich.|Он грозит ещё большим, 3 Царств 12. И царство раскололось.|3
0|Mene mene tekel bedeutet, dass der König noch lange regieren wird.|«Мене, мене, текел» значит, что царь будет править ещё долго.|Seine Tage sind gezählt, Daniel 5.|Его царству положен конец, Даниил 5.|2
0|Ester sagt dem König gleich am ersten Tag, dass sie Jüdin ist.|Есфирь в первый же день говорит царю, что она иудеянка.|Mordechai hatte ihr verboten, davon zu reden, Ester 2.|Мардохей запретил ей об этом говорить, Есфирь 2.|3
0|Hiob bekommt nach seinem Leid keine Kinder mehr.|После страданий у Иова больше не было детей.|Er bekommt noch sieben Söhne und drei Töchter, Hiob 42.|У него родились семь сыновей и три дочери, Иов 42.|2
0|Jona predigt: Noch hundert Tage, dann geht Ninive unter.|Иона проповедует: ещё сто дней, и Ниневия будет разрушена.|Vierzig Tage, Jona 3|Сорок дней, Иона 3|2
0|Johannes der Täufer lebt von Brot und Fisch.|Иоанн Креститель питается хлебом и рыбой.|Von Heuschrecken und wildem Honig, Matthäus 3|Акридами и диким мёдом, Матфея 3|1
0|Die Tänzerin, die den Kopf von Johannes verlangt, heißt in der Bibel Salome.|Танцовщицу, попросившую голову Иоанна, в Библии зовут Саломея.|Dort ist sie nur die Tochter der Herodias, Markus 6. Der Name steht beim Geschichtsschreiber Josephus.|Там она просто дочь Иродиады, Марка 6. Имя известно от историка Иосифа Флавия.|3
0|Maria Magdalena wird in der Bibel als Prostituierte bezeichnet.|В Библии Мария Магдалина названа блудницей.|Nein. Es heißt nur, dass sieben Dämonen von ihr ausgefahren waren, Lukas 8.|Нет. Сказано лишь, что из неё вышли семь бесов, Луки 8.|2
0|Das erste Wunder von Jesus im Johannesevangelium ist die Heilung eines Blinden.|Первое чудо Иисуса в Евангелии от Иоанна — исцеление слепого.|Er macht in Kana Wasser zu Wein, Johannes 2.|В Кане он превращает воду в вино, Иоанна 2.|1
0|Brüder von Jesus werden in der Bibel nirgends erwähnt.|Братья Иисуса в Библии нигде не упоминаются.|Markus 6 nennt vier mit Namen: Jakobus, Joses, Judas und Simon.|В Марка 6 названы четверо: Иаков, Иосия, Иуда и Симон.|2
0|Jesus reitet auf einem weißen Pferd in Jerusalem ein.|Иисус въезжает в Иерусалим на белом коне.|Auf einem jungen Esel, Johannes 12|На молодом осле, Иоанна 12|1
0|Barabbas sitzt im Gefängnis, weil er Steuern unterschlagen hat.|Варавва сидит в тюрьме за то, что присвоил налоги.|Wegen Aufruhr und Mord, Markus 15|За мятеж и убийство, Марка 15|2
0|Simon von Kyrene meldet sich freiwillig, um das Kreuz zu tragen.|Симон Киринеянин сам вызывается нести крест.|Die Soldaten zwingen ihn, Matthäus 27.|Воины заставили его, Матфея 27.|2
0|Thomas sieht den auferstandenen Jesus als Erster.|Фома первым видит воскресшего Иисуса.|Maria Magdalena, Markus 16|Мария Магдалина, Марка 16|2
0|Den Platz von Judas unter den Zwölf bekommt Paulus.|Место Иуды среди двенадцати занимает Павел.|Matthias, durch das Los, Apostelgeschichte 1|Матфий, по жребию, Деяния 1|2
0|Stephanus wird gekreuzigt.|Стефана распинают.|Er wird gesteinigt, Apostelgeschichte 7.|Его побивают камнями, Деяния 7.|2
0|Paulus ist von Beruf Fischer.|Павел по профессии рыбак.|Zeltmacher, Apostelgeschichte 18|Он делал палатки, Деяния 18|1
0|Nach dem Schiffbruch rettet sich Paulus auf die Insel Zypern.|После кораблекрушения Павел спасается на острове Кипр.|Nach Malta, Apostelgeschichte 28|На острове Мелит (Мальта), Деяния 28|3
0|Die Mutter von Timotheus heißt Lydia.|Мать Тимофея зовут Лидия.|Eunike, und die Großmutter heißt Lois, 2. Timotheus 1.|Евника, а бабушку Лоида, 2 Тимофею 1.|3
0|Lydia aus Thyatira handelt mit Gewürzen.|Лидия из Фиатир торгует пряностями.|Mit Purpur, Apostelgeschichte 16|Багряницей, то есть пурпурной тканью, Деяния 16|3
0|Philippus tauft unterwegs einen Beamten aus Rom.|Филипп крестит в дороге вельможу из Рима.|Einen Kämmerer aus Äthiopien, Apostelgeschichte 8|Евнуха из Эфиопии, Деяния 8|2
0|Zacharias wird blind, weil er dem Engel nicht glaubt.|Захария слепнет, потому что не поверил ангелу.|Er wird stumm, Lukas 1.|Он онемел, Луки 1.|2
0|Der zwölfjährige Jesus ist nur ein paar Stunden verschwunden.|Двенадцатилетний Иисус пропадает всего на несколько часов.|Die Eltern finden ihn erst nach drei Tagen, Lukas 2.|Родители нашли его только через три дня, Луки 2.|2
0|Einer der sieben Briefe in der Offenbarung geht an die Gemeinde in Rom.|Одно из семи посланий Откровения адресовано церкви в Риме.|Alle sieben gehen nach Kleinasien, von Ephesus bis Laodizea, Offenbarung 1.|Все семь написаны в Малую Азию, от Ефеса до Лаодикии, Откровение 1.|3
0|Johannes sieht die Offenbarung auf der Insel Kreta.|Иоанн получает откровение на острове Крит.|Auf Patmos, Offenbarung 1|На Патмосе, Откровение 1|2
0|Das neue Jerusalem hat sieben Tore.|В новом Иерусалиме семь ворот.|Zwölf, Offenbarung 21|Двенадцать, Откровение 21|3
0|Die „sieben Todsünden“ stehen als Liste in der Bibel.|Список «семи смертных грехов» есть в Библии.|Die Liste kommt aus der Kirchengeschichte. In Sprüche 6 stehen sieben andere Dinge, die Gott hasst.|Он появился в церковной традиции. В Притчах 6 названы семь других вещей, которые ненавидит Бог.|3
0|Der längste Psalm hat 100 Verse.|В самом длинном псалме 100 стихов.|Psalm 119 hat 176.|В псалме 118 (119) 176 стихов.|3
0|Der Stamm Levi bekommt das größte Stück Land.|Колено Левия получает самый большой удел земли.|Die Priester und Leviten bekommen kein eigenes Erbteil, 4. Mose 18.|Священники и левиты не получают своего удела, Числа 18.|3
0|Der entlaufene Sklave im Philemonbrief heißt Titus.|Беглого раба в Послании к Филимону зовут Тит.|Onesimus|Онисим|3
0|Isebel ist die Frau von König David.|Иезавель — жена царя Давида.|Von König Ahab, 1. Könige 16|Царя Ахава, 3 Царств 16|2
0|Goliat stirbt durch einen Pfeil von David.|Голиаф погибает от стрелы Давида.|Ein Stein aus der Schleuder trifft ihn an der Stirn, 1. Samuel 17.|Камень из пращи попал ему в лоб, 1 Царств 17.|1
0|Noah lässt als Ersten einen Adler aus der Arche fliegen.|Первым Ной выпускает из ковчега орла.|Einen Raben, danach die Taube, 1. Mose 8|Ворона, а потом голубя, Бытие 8|2
0|Die Königin von Saba kommt, um Salomo zu heiraten.|Царица Савская приезжает, чтобы выйти замуж за Соломона.|Sie will ihn mit Rätseln prüfen, 1. Könige 10. Von einer Hochzeit steht dort nichts.|Она хочет испытать его загадками, 3 Царств 10. О свадьбе там ни слова.|3`)};
