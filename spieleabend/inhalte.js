// Inhalte für „Hochstapler“, alles fest auf Deutsch | Russisch.
// w: Geheimwörter je Kategorie. q: „Wer von uns …?“. b: „Bibel oder Bluff?“ (1 = steht drin, 0 = nicht).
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
1|Eine Eselin beschwert sich bei ihrem Besitzer darüber, dass er sie schlägt.|Ослица жалуется хозяину, что он её бьёт.|Bileams Eselin, 4. Mose 22|Валаамова ослица, Числа 22
1|Ein junger Mann schläft bei einer langen Predigt ein und fällt aus dem dritten Stock.|Юноша засыпает на длинной проповеди и падает с третьего этажа.|Eutychus bei der Predigt des Paulus, Apostelgeschichte 20. Er wurde wieder lebendig.|Евтих на проповеди Павла, Деяния 20. Его вернули к жизни.
1|Jemand bindet 300 Füchsen Fackeln an die Schwänze.|Некто привязывает факелы к хвостам 300 лисиц.|Simson, Richter 15|Самсон, Судей 15
1|Ein mächtiger König frisst Gras wie ein Ochse.|Могучий царь ест траву, как вол.|Nebukadnezar, Daniel 4|Навуходоносор, Даниил 4
1|Eine Steuer soll mit einer Münze aus einem Fischmaul bezahlt werden.|Подать велено заплатить монетой изо рта рыбы.|Jesus zu Petrus, Matthäus 17|Иисус говорит это Петру, Матфея 17
1|Ein König besitzt ein Bett aus Eisen, das etwa vier Meter lang ist.|У царя есть железная кровать длиной около четырёх метров.|König Og von Baschan, 5. Mose 3|Ог, царь Васанский, Второзаконие 3
1|Ein Königssohn bleibt mit dem Kopf in einem Baum hängen, während sein Maultier weiterläuft.|Царский сын застревает головой в ветвях дерева, а мул под ним убегает.|Absalom, 2. Samuel 18|Авессалом, 2 Царств 18
1|Ein König hat 700 Frauen und dazu 300 Nebenfrauen.|У царя было 700 жён и ещё 300 наложниц.|Salomo, 1. Könige 11|Соломон, 3 Царств 11
1|David spielt den Verrückten und lässt sich Speichel in den Bart laufen.|Давид притворяется безумным и пускает слюну по бороде.|Auf der Flucht beim König von Gat, 1. Samuel 21|Когда бежал к царю Гефскому, 1 Царств 21
1|Eine Magd freut sich so über Petrus, dass sie ihn vor der Tür stehen lässt.|Служанка так обрадовалась Петру, что забыла открыть ему дверь.|Rhode, Apostelgeschichte 12|Рода, Деяния 12
1|Ein junger Mann flieht nackt, weil man ihn an seinem Tuch festhält.|Юноша убегает нагим, потому что его схватили за покрывало.|Bei der Verhaftung von Jesus, Markus 14|При аресте Иисуса, Марка 14
1|Eine eiserne Axt schwimmt auf dem Wasser.|Железный топор всплывает в воде.|Ein Wunder durch Elisa, 2. Könige 6|Чудо через Елисея, 4 Царств 6
1|Besser auf einer Ecke des Daches wohnen als mit einer streitsüchtigen Frau im Haus.|Лучше жить в углу на кровле, чем со сварливою женою в доме.|Sprüche 21|Притчи 21
1|Ein Prophet isst eine Schriftrolle, und sie schmeckt süß wie Honig.|Пророк съедает свиток, и тот сладок, как мёд.|Hesekiel 3|Иезекииль 3
1|Raben bringen einem Propheten Brot und Fleisch.|Вороны приносят пророку хлеб и мясо.|Elia am Bach Krit, 1. Könige 17|Илия у потока Хораф, 3 Царств 17
1|Ein Prophet macht sich lustig: Vielleicht schläft euer Gott ja gerade.|Пророк насмехается: может быть, ваш бог спит?|Elia zu den Propheten des Baal, 1. Könige 18|Илия пророкам Ваала, 3 Царств 18
1|Ein König kann nicht schlafen und lässt sich aus der Chronik vorlesen.|Царь не может уснуть и велит читать ему летопись.|Der Perserkönig im Buch Ester, Kapitel 6|Персидский царь, Есфирь 6
1|Goldene Mäuse werden als Opfergabe verschickt.|Золотых мышей отправляют в дар как жертву.|Von den Philistern, 1. Samuel 6|От филистимлян, 1 Царств 6
1|Die Schiffe eines Königs bringen Affen und Pfauen mit.|Корабли царя привозят обезьян и павлинов.|Salomo, 1. Könige 10|Соломон, 3 Царств 10
1|Eine Frau beschwert sich bei Jesus, dass ihre Schwester nicht im Haushalt hilft.|Женщина жалуется Иисусу, что сестра не помогает ей по хозяйству.|Marta über Maria, Lukas 10|Марфа о Марии, Луки 10
1|Ein Prophet ärgert sich so über eine vertrocknete Pflanze, dass er sterben will.|Пророк так расстроился из-за засохшего растения, что захотел умереть.|Jona 4|Иона 4
1|Wer nicht arbeiten will, soll auch nicht essen.|Кто не хочет трудиться, тот и не ешь.|2. Thessalonicher 3|2 Фессалоникийцам 3
1|Hochmut kommt vor dem Fall.|Погибели предшествует гордость.|Sprüche 16|Притчи 16
1|Trink nicht nur Wasser, sondern auch ein wenig Wein wegen deines Magens.|Пей не одну воду, но и немного вина ради желудка твоего.|Paulus an Timotheus, 1. Timotheus 5|Павел Тимофею, 1 Тимофею 5
1|Der Faule bleibt zu Hause und sagt: Draußen ist ein Löwe!|Ленивец сидит дома и говорит: на улице лев!|Sprüche 22|Притчи 22
1|Soldaten werden danach ausgesucht, wie sie Wasser trinken.|Воинов отбирают по тому, как они пьют воду.|Gideons 300 Männer, Richter 7|300 воинов Гедеона, Судей 7
1|Ein Bräutigam merkt erst am Morgen, dass er die falsche Schwester geheiratet hat.|Жених только утром понимает, что женился не на той сестре.|Jakob und Lea, 1. Mose 29|Иаков и Лия, Бытие 29
1|Ein Prophet wird als Kahlkopf verspottet, und dann kommen zwei Bärinnen.|Пророка дразнят плешивым, и тут выходят две медведицы.|Elisa, 2. Könige 2|Елисей, 4 Царств 2
0|Hilf dir selbst, dann hilft dir Gott.|На Бога надейся, а сам не плошай.|Nur ein Sprichwort, es steht nirgends in der Bibel.|Это просто пословица, в Библии её нет.
0|Eva pflückt einen Apfel.|Ева срывает яблоко.|In 1. Mose 3 steht nur „Frucht“. Welche, wird nicht gesagt.|В Бытии 3 сказано только «плод», а какой, не уточняется.
0|Die Weisen aus dem Morgenland heißen Caspar, Melchior und Balthasar.|Волхвов звали Каспар, Мельхиор и Бальтазар.|Matthäus 2 nennt weder Namen noch Anzahl, nur drei Geschenke.|В Матфея 2 нет ни имён, ни числа, только три дара.
0|Ochse und Esel stehen in der Weihnachtsgeschichte neben der Krippe.|В рассказе о Рождестве у яслей стоят вол и осёл.|Lukas 2 erwähnt nur die Krippe, keine Tiere im Stall.|В Луки 2 есть только ясли, животные у них не упомянуты.
0|Paulus fällt vor Damaskus vom Pferd.|Под Дамаском Павел падает с коня.|In Apostelgeschichte 9 fällt er zu Boden. Ein Pferd kommt nicht vor.|В Деяниях 9 он падает на землю, но коня там нет.
0|Delila schneidet Simson eigenhändig die Haare ab.|Далила собственноручно остригает Самсона.|Sie ruft einen Mann, der es macht, Richter 16.|Она позвала человека, который это сделал, Судей 16.
0|Geld ist die Wurzel allen Übels.|Деньги — корень всех зол.|Fast! In 1. Timotheus 6 steht: die Liebe zum Geld.|Почти! В 1 Тимофею 6 сказано: сребролюбие, то есть любовь к деньгам.
0|Lots Frau erstarrt zu Stein.|Жена Лота превращается в камень.|Zu einer Salzsäule, 1. Mose 19|В соляной столп, Бытие 19
0|Die Arche Noah landet auf dem Berg Sinai.|Ноев ковчег останавливается на горе Синай.|Auf dem Gebirge Ararat, 1. Mose 8|На горах Араратских, Бытие 8
0|Josef bekommt seinen besonderen Rock von seinen Brüdern geschenkt.|Братья дарят Иосифу его особую одежду.|Vom Vater Jakob, 1. Mose 37. Die Brüder waren neidisch.|Её подарил отец Иаков, Бытие 37. Братья завидовали.
0|Zachäus fällt vom Baum, direkt vor die Füße von Jesus.|Закхей падает с дерева прямо к ногам Иисуса.|Er steigt schnell herunter, Lukas 19. Gefallen ist er nicht.|Он поспешно слез, Луки 19. Падения не было.
0|Noah muss umkehren, weil er die Hühner vergessen hat.|Ною приходится вернуться, потому что он забыл кур.|Frei erfunden!|Чистая выдумка!
0|König David verliert eine Wette und geht drei Tage lang rückwärts.|Царь Давид проигрывает спор и три дня ходит задом наперёд.|Frei erfunden!|Чистая выдумка!
0|Petrus schnarcht im Boot so laut, dass die anderen ihn wecken.|Пётр так храпит в лодке, что его будят остальные.|Erfunden. Im Boot schlief Jesus, mitten im Sturm, Markus 4.|Выдумка. В лодке спал Иисус, прямо во время бури, Марка 4.
0|Morgenstund hat Gold im Mund.|Кто рано встаёт, тому Бог подаёт.|Nur ein Sprichwort.|Просто пословица.
0|Salomo lässt für seine Lieblingskatze einen kleinen Thron bauen.|Соломон велит сделать маленький трон для любимой кошки.|Frei erfunden!|Чистая выдумка!
0|Mose bekommt die Zehn Gebote auf drei Steintafeln, eine zerbricht unterwegs.|Моисей получает десять заповедей на трёх скрижалях, и одна разбивается по дороге.|Es waren zwei Tafeln, und Mose zerbrach beide, 2. Mose 32.|Скрижалей было две, и Моисей разбил обе, Исход 32.
0|Die Mauern von Jericho fallen nach drei Tagen.|Стены Иерихона падают через три дня.|Am siebten Tag, Josua 6|На седьмой день, Иисус Навин 6
0|Goliat fordert David zu einem Wettessen heraus.|Голиаф вызывает Давида на состязание, кто больше съест.|Frei erfunden!|Чистая выдумка!
0|Reden ist Silber, Schweigen ist Gold.|Слово — серебро, молчание — золото.|Nur ein Sprichwort. Ähnliche Gedanken stehen aber in den Sprüchen.|Просто пословица. Но похожие мысли есть в Притчах.
0|Methusalem wird genau 1000 Jahre alt.|Мафусаил прожил ровно 1000 лет.|Er wurde 969, 1. Mose 5.|Он прожил 969 лет, Бытие 5.`)};
