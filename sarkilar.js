/* Şarkı desteleri / Song decks
   Her satır bir kart: Şarkı adı / Sanatçı      One card per line: Title / Artist
   Başında * olanlar daha zor: altın kart onlardan çıkar. / * marks the harder ones, used for the golden card.
   Yıl ve tür altında durur; x: yılı olmayanlar. / Grouped by decade and genre; x: no decade. */
const SARKILAR={tr:{
 1990:{
pop:`
Şımarık / Tarkan
Hepsi Senin mi? / Tarkan
Kış Güneşi / Tarkan
Ölürüm Sana / Tarkan
Kıl Oldum / Tarkan
* Salına Salına Sinsice / Tarkan
İkimizin Yerine / Tarkan
Hadi Bakalım / Sezen Aksu
Gülümse / Sezen Aksu
* Masum Değiliz / Sezen Aksu
Sakin Ol / Sertab Erener
* Zor Kadın / Sertab Erener
Med Cezir / Levent Yüksel
* Yeter ki Onursuz Olmasın Aşk / Levent Yüksel
Zalim / Levent Yüksel
Onun Arabası Var / Mustafa Sandal
Araba / Mustafa Sandal
* Aya Benzer / Mustafa Sandal
Abone / Yonca Evcimik
Bandıra Bandıra / Yonca Evcimik
8.15 Vapuru / Yonca Evcimik
Yaparım Bilirsin / Kenan Doğulu
Sımsıkı Sıkı Sıkı / Kenan Doğulu
Benimle Oynama / Burak Kut
* Yaşandı Bitti / Burak Kut
Ateşteyim / Çelik
Hercai / Çelik
Karabiber / Serdar Ortaç
Gir Kanıma / Harun Kolçak
Ay İnanmıyorum / Aşkın Nur Yengi
* Serserim Benim / Aşkın Nur Yengi
* Çok Uzaklarda / Nilüfer
Yalan / Candan Erçetin
* Umurumda Değil / Candan Erçetin
Ayı / Barış Manço
Müsaadenizle Çocuklar / Barış Manço
Ali Desidero / MFÖ
Mazeretim Var Asabiyim Ben / MFÖ
* Özledim / İzel, Çelik, Ercan
Kızımız Olacaktı / İzel
Macera Dolu Amerika / Rafet El Roman
Sevdik Sevdalandık / Reyhan Karaca
Ankara'dan Abim Geldi / Grup Gündoğarken
Ateşini Yolla Bana / Hakan Peker
Karam / Hakan Peker
* Olmadı Yar / Asya
* Delice Bir Sevda / Ege
Hovarda / Emel Müftüoğlu
Ellerim Bomboş / Fatih Erkoç
Gitme Kal Bu Şehirde / Nazan Öncel
Erkekler de Yanar / Nazan Öncel
Yemin Ettim / Kayahan
* Odalarda Işıksızım / Kayahan
Be Adam / Gülşen
Arnavut Kaldırımı / Demet Sağıroğlu
* Gönül Yareler İçinde / Bendeniz
Adam / Sibel Alaş
Sabır / Göksel
Divane / Yaşar
* Kumralım / Yaşar
Her Gece / Mirkelam
Hadi Yine İyisin / Tayfun
* Sonuna Kadar / Ferda Anıl Yarkın
* Yerine Sevemem / Gökhan Kırdar
Dinle / Şebnem Paker
* Kum Gibi / Ahmet Kaya`,
rap:`
Cartel / Cartel`,
rock:`
Vazgeçtim Dünyadan / Şebnem Ferah
* Bu Aşk Fazla Sana / Şebnem Ferah
Yağmurlar / Şebnem Ferah
Papatya / Teoman
* Ne Ekmek Ne de Su / Teoman
Köprüaltı / Duman
Hatun / Duman
* Halimiz Duman / Duman
Yollarda / Haluk Levent
Akdeniz Akşamları / Haluk Levent
* İki Yol / Mavi Sakal
Bu Akşam Ölürüm / Murat Kekilli
* Dağları Deldim / Özlem Tekin
Aşk Her Şeyi Affeder mi? / Özlem Tekin
Sözlerimi Geri Alamam / Bulutsuzluk Özlemi
* Gündüz Gece / Pentagram
Holigan / Athena
Raptiye Rap Rap / Cem Karaca
* Kalamış Parkı / Kargo`},
 2000:{
pop:`
Kuzu Kuzu / Tarkan
Hüp / Tarkan
Dudu / Tarkan
Gülümse Kaderine / Tarkan
* Arada Bir / Tarkan
Pare Pare / Tarkan
Everyway That I Can / Sertab Erener
* Aşk Ölmez, Biz Ölürüz / Sertab Erener
Düm Tek Tek / Hadise
Shake It Up Şekerim / Kenan Doğulu
Çakkıdı / Kenan Doğulu
* Süper Star / Sibel Tüzün
Of Of / Gülşen
Yurtta Aşk Cihanda Aşk / Gülşen
Bütün Kızlar Toplandık / Nil Karaibrahimgil
* Pırlanta / Nil Karaibrahimgil
Sen Yoluna Ben Yoluma / Hande Yener
Kırmızı / Hande Yener
Romeo / Hande Yener
Afedersin / Demet Akalın
Dansöz / Serdar Ortaç
Uçacaksın / Gülben Ergen
Aşkı Bulamam Ben / Murat Boz
Püf / Murat Boz
Zalim / Yalın
İnşallah / Sıla
Depresyondayım / Göksel
Ay / Tarkan
Verme / Tarkan
Vay Anam Vay / Tarkan
Yalanın Batsın / Hande Yener
Acele Etme / Hande Yener
Kelepçe / Hande Yener
Uçurum / Murat Boz
Para Yok / Murat Boz
Küçücüğüm / Yalın
Allah Belanı Versin / İsmail YK
Bas Gaza / İsmail YK
Muamma / Atiye
Olmaz Oğlan / Hepsi
Vitrin / Ajda Pekkan
* Keskin Bıçak / Sezen Aksu
Seviyorum Sevmiyorum / Nil Karaibrahimgil`,
rock:`
Cambaz / mor ve ötesi
Bir Derdim Var / mor ve ötesi
Deli / mor ve ötesi
Senden Daha Güzel / Duman
Her Şeyi Yak / Duman
* Aman Aman / Duman
Seni Kendime Sakladım / Duman
Bir Kadın Çizeceksin / maNga
Cevapsız Sorular / maNga
* Dursun Zaman / maNga
* For Real / Athena
Paramparça / Teoman
Gönülçelen / Teoman
* Renkli Rüyalar Oteli / Teoman
Kupa Kızı ve Sinek Valesi / Teoman
Afili Yalnızlık / Emre Aydın
Belki Bir Gün Özlersin / Emre Aydın
* Can Kırıkları / Şebnem Ferah
* Mayın Tarlası / Şebnem Ferah
Hele Bi Gel / Pinhani
* Elalem / Gripin
* Bu Akşam / Duman
* Sil Baştan / Şebnem Ferah
* Yıldızların Altında / Kargo
Fırtınam / Hayko Cepkin
Bu Sabahların Bir Anlamı Olmalı / Vega
* Edepsiz Komedya / Sakin
* Ahtapotlar / Zakkum
Falan Filan / Redd
İstanbul'da Sonbahar / Teoman
Çakıl Taşları / Şebnem Ferah
Elfida / Haluk Levent`,
rap:`
Neyim Var Ki / Ceza, Sagopa Kajmer
* Rapstar / Ceza
* Yerli Plaka / Ceza
Holocaust / Ceza
Med Cezir / Ceza
Fark Var / Ceza
* Panorama Harem / Ceza
* Ben Ağlamazken / Ceza
Baytar / Sagopa Kajmer
* Vasiyet / Sagopa Kajmer
* Bir Pesimistin Gözyaşları / Sagopa Kajmer
İstisnalar Kaideyi Bozmaz / Sagopa Kajmer
Düşersem Yanarım / Sagopa Kajmer
* İstanbul / Nefret`},
 2010:{
pop:`
Öp / Tarkan
Adımı Kalbine Yaz / Tarkan
Yolla / Tarkan
Beni Çok Sev / Tarkan
İsyan / Halil Sezai
Sen Olsan Bari / Aleyna Tilki
Cevapsız Çınlama / Emrah Karaduman, Aleyna Tilki
Yalnız Çiçek / Aleyna Tilki
Bangır Bangır / Gülşen
Yatcaz Kalkcaz Ordayım / Gülşen
İltimas / Gülşen
* Hayat Öpücüğü / Murat Boz
Janti / Murat Boz
* Adını Bilen Yazsın / Murat Boz
Süperman / Hadise
Nerdesin Aşkım / Hadise
Miş Miş / Simge
Yankı / Simge
Aşkın Olayım / Simge
Kalbimin Tek Sahibine / İrem Derici
* Dantel / İrem Derici
Çok Çok / Edis
Dudak / Edis
Öyle Kolaysa / Mabel Matiz
Evli, Mutlu, Çocuklu / Demet Akalın
* Türkan / Demet Akalın
Acısa da Öldürmez / Sıla
Yabancı / Sıla
* Afitap / Sıla
* Love Me Back / Can Bonomo
Derdim Olsun / Reynmen
Leila / Reynmen
Eteği Belinde / Manuş Baba
* Es / Mustafa Ceceli
* İstersen / Buray
Adeyyo / Ece Seçkin
Bağdat / Ayla Çelik
Okyanus / Derya Uluğ
* Saçlar / Kalben
Ben Yoruldum Hayat / Mümin Sarıkaya
Cuppa / Tarkan
* Hop De / İskender Paydaş, Tarkan
Sevdanın Son Vuruşu / Tarkan
Öpücem / Simge
Farkımız Var / Hadise
Prenses / Hadise
Sıfır Tolerans / Hadise
Zorun Ne Sevgilim / İrem Derici
* Benim Ol / Edis
Sözde Ayrılık / Gülşen
Bir İhtimal Biliyorum / Gülşen
Geri Dönüş Olsa / Murat Boz
Özledim / Murat Boz
* Gel / Mabel Matiz
Naber / Hande Yener
* Bodrum / Hande Yener
Hoşuna mı Gidiyor / Ece Seçkin
Bulutlara Esir Olduk / Oğuzhan Koç
* İçimdeki Duman / İlyas Yalçıntaş`,
rock:`
Hoşçakal / Emre Aydın
Pembe Mezarlık / Model
Değmesin Ellerimiz / Model
We Could Be the Same / maNga
* Boş Gemiler / Yüzyüzeyken Konuşuruz
Durma Yağmur Durma / Gripin
Dinle Beni Bi' / Yüzyüzeyken Konuşuruz
Ne Farkeder / Yüzyüzeyken Konuşuruz
* Kendi Evimde Deplasmandayım / Yüzyüzeyken Konuşuruz
Koca Yaşlı Şişko Dünya / Adamlar
Utanmazsan Unutmam / Adamlar
Zombi / Adamlar
* Acının İlacı / Adamlar
Hikaye / Adamlar
Dip / Madrigal
Seni Dert Etmeler / Madrigal
Belki / Dedublüman
Öyle Dertli / Duman
Anason / Zakkum
* Mey / Model
* Bu Kız / Son Feci Bisiklet`,
rap:`
* Geceler / Ezhel
AYA / Murda, Ezhel
Mekanın Sahibi / Norm Ender
* Susamam / Şanışer ve diğerleri
Günah Benim / Eypio, Burak King
Şehrimin Tadı / Ezhel
İmkansızım / Ezhel
Alo / Ezhel
Pavyon / Ezhel
* Küvet / Ezhel
Heyecanı Yok / Gazapizm
Unutulacak Dünler / Gazapizm
* Ölüler Dirilerden Çalacak / Gazapizm
Gömün Beni Çukura / Eypio
* Naim / Eypio
Suspus / Ceza
Demet Akalın / Ben Fero
3 2 1 / Ben Fero
Biladerim İçin / Ben Fero
* Mahallemiz Esmer / Ben Fero
Olabilir / Eno, Mero`},
 2020:{
pop:`
Bi' Tek Ben Anlarım / KÖFN
Yakışıklı / KÖFN, Simge, Salman Tin
Martılar / Edis
Arıyorum / Edis
Kendime Sardım / Oğuzhan Koç
Uslanmıyor Bu / Zeynep Bastık
* Marlon Brando / Zeynep Bastık
* Ara / Zeynep Bastık
Lan / Zeynep Bastık
Antidepresan / Mabel Matiz, Mert Demir
Karakol / Mabel Matiz
Ateşe Düştüm / Mert Demir
Hayatım Kaymış / Melek Mosso
Geççek / Tarkan
Lolipop / Gülşen
Yana Yana / Semicenk, Reynmen
Pişman Değilim / Semicenk, Doğu Swag
Küle Dönmüşsün / Semicenk, Doğu Swag
Sevecek Sandım / Semicenk
Canın Sağ Olsun / Semicenk, Rast
Sen Kaldın / Semicenk
* Gözlerinden Gözlerine / Semicenk
* Retrograde / Aleyna Tilki
* Renklensin / Reynmen
* Zamansızdık / manifest
Ali Cabbar / Emir Can İğrek
Coş Dalgalan / Hadise
Küçük Bir Yol / Hadise
Hay Hay / Hadise
* Feryat / Hadise
Ara Beni / Hadise
Nasır / Melike Şahin
Diva Yorgun / Melike Şahin
Canın Beni Çekti / Melike Şahin
* Durma Yürüsene / Melike Şahin
Çıkmaz Bir Sokakta / Semicenk
Hileli / manifest, Ajda Pekkan
Amatör / manifest
* Snap / manifest`,
rap:`
Bi Sonraki Hayatımda Gel / Ezhel, Murda
Bul Beni / Ezhel
Bilmem Mi? / Sefo
Isabelle / Sefo
Affettim / Sefo
Krvn / UZI
Arasan Da / UZI
* Paparazzi / UZI
* Makina / UZI
* Caney / UZI
İmdat / cakal
Suçlarımdan Biri / Güneş
Dua / Güneş, UZI
* NKBİ / Güneş
* Ölebilirim / Bedo, Patron
Cıstak / Era7capone, Batuflex, Narco
* Dale Don Dale / ElMusto
Sezen Aksu / Lvbel C5
Doğuştan Beri Haklıyım / Lvbel C5
Sevmeyi Denemedin / BLOK3
Vur / BLOK3
Napıyosun Mesela? / BLOK3
Keşke / BLOK3, Ati242
Kusura Bakma / BLOK3
Git / BLOK3
Sebebi Yar / BLOK3
* Habibi / BLOK3, Stefflon Don
HAVHAVHAV / Lvbel C5
Çooook Pardon / Lvbel C5, AKDO
* Bana Ne Bu Sevdalardan / Ezhel`,
rock:`
Sana Güvenmiyorum / Dedublüman, Aleyna Tilki`},
 x:{
arabesk:`
Batsın Bu Dünya / Orhan Gencebay
Hatasız Kul Olmaz / Orhan Gencebay
Dil Yarası / Orhan Gencebay
Bir Teselli Ver / Orhan Gencebay
Dertler Benim Olsun / Orhan Gencebay
* Kaderimin Oyunu / Orhan Gencebay
Beni Böyle Sev / Orhan Gencebay
İtirazım Var / Müslüm Gürses
Hangimiz Sevmedik / Müslüm Gürses
Nilüfer / Müslüm Gürses
Affet / Müslüm Gürses
* Kaç Kadeh Kırıldı / Müslüm Gürses
* Seni Yazdım / Müslüm Gürses
Hadi Gel Köyümüze Geri Dönelim / Ferdi Tayfur
Huzurum Kalmadı / Ferdi Tayfur
* Bana Sor / Ferdi Tayfur
* Emmoğlu / Ferdi Tayfur
Ayağında Kundura / İbrahim Tatlıses
Mavi Mavi / İbrahim Tatlıses
Haydi Söyle / İbrahim Tatlıses
Dom Dom Kurşunu / İbrahim Tatlıses
* Leylim Ley / İbrahim Tatlıses
Demir Attım Yalnızlığa / Ebru Gündeş
* Tanrı Misafiri / Ebru Gündeş
Yıkılmadım / Mahsun Kırmızıgül
Alem Buysa Kral Sensin / Mahsun Kırmızıgül
* Kim Bilir / Kibariye
Acıların Çocuğu / Emrah
* Boynu Bükükler / Emrah
Canısı / İbrahim Erkal
* Duyanlara Duymayanlara / Cengiz Kurtoğlu
* Sen Affetsen Ben Affetmem / Bergen`},
},
en:{
 1990:{
pop:`
...Baby One More Time / Britney Spears
Wannabe / Spice Girls
* Spice Up Your Life / Spice Girls
I Want It That Way / Backstreet Boys
Everybody (Backstreet's Back) / Backstreet Boys
Believe / Cher
My Heart Will Go On / Celine Dion
I Will Always Love You / Whitney Houston
Vogue / Madonna
* Ray of Light / Madonna
Black or White / Michael Jackson
Hero / Mariah Carey
* Fantasy / Mariah Carey
All I Want for Christmas Is You / Mariah Carey
MMMBop / Hanson
Livin' la Vida Loca / Ricky Martin
Genie in a Bottle / Christina Aguilera
Macarena / Los del Río
Barbie Girl / Aqua
Torn / Natalie Imbruglia
Angels / Robbie Williams
Nothing Compares 2 U / Sinéad O'Connor
Man! I Feel Like a Woman! / Shania Twain
* Kiss from a Rose / Seal
Mambo No. 5 / Lou Bega
The Sign / Ace of Base
* All That She Wants / Ace of Base
* Freedom! '90 / George Michael
* Back for Good / Take That
Ironic / Alanis Morissette
* Lovefool / The Cardigans`,
rap:`
Ice Ice Baby / Vanilla Ice
U Can't Touch This / MC Hammer
Gangsta's Paradise / Coolio, L.V.
California Love / 2Pac, Dr. Dre
* Changes / 2Pac
Juicy / The Notorious B.I.G.
* Hypnotize / The Notorious B.I.G.
Killing Me Softly / Fugees
No Scrubs / TLC
Waterfalls / TLC
Jump Around / House of Pain
Baby Got Back / Sir Mix-a-Lot
My Name Is / Eminem
Gettin' Jiggy wit It / Will Smith
Men in Black / Will Smith
Say My Name / Destiny's Child
I'll Be Missing You / Puff Daddy, Faith Evans
* Doo Wop (That Thing) / Lauryn Hill
* The Boy Is Mine / Brandy, Monica
* This Is How We Do It / Montell Jordan`,
rock:`
Smells Like Teen Spirit / Nirvana
Come as You Are / Nirvana
Wonderwall / Oasis
* Don't Look Back in Anger / Oasis
Enter Sandman / Metallica
Nothing Else Matters / Metallica
Losing My Religion / R.E.M.
Creep / Radiohead
Under the Bridge / Red Hot Chili Peppers
Californication / Red Hot Chili Peppers
Zombie / The Cranberries
* Linger / The Cranberries
Basket Case / Green Day
Iris / Goo Goo Dolls
* Bitter Sweet Symphony / The Verve
Song 2 / Blur
* Everlong / Foo Fighters
Don't Speak / No Doubt
All Star / Smash Mouth
I Don't Want to Miss a Thing / Aerosmith
November Rain / Guns N' Roses
* Black Hole Sun / Soundgarden
What's Up? / 4 Non Blondes
All the Small Things / blink-182`,
dance:`
What Is Love / Haddaway
Rhythm Is a Dancer / Snap!
* The Power / Snap!
Blue (Da Ba Dee) / Eiffel 65
Around the World / Daft Punk
* Children / Robert Miles
Freed from Desire / Gala
* Mr. Vain / Culture Beat
No Limit / 2 Unlimited
* Be My Lover / La Bouche
Firestarter / The Prodigy
Sandstorm / Darude
Cotton Eye Joe / Rednex
Scatman / Scatman John
* Show Me Love / Robin S.
Gonna Make You Sweat / C+C Music Factory
Better Off Alone / Alice Deejay`},
 2000:{
pop:`
Oops!... I Did It Again / Britney Spears
Toxic / Britney Spears
Can't Get You Out of My Head / Kylie Minogue
Umbrella / Rihanna, Jay-Z
Don't Stop the Music / Rihanna
Just Dance / Lady Gaga
Poker Face / Lady Gaga
Bad Romance / Lady Gaga
Whenever, Wherever / Shakira
Hips Don't Lie / Shakira
* Cry Me a River / Justin Timberlake
SexyBack / Justin Timberlake
Rehab / Amy Winehouse
Back to Black / Amy Winehouse
* Crazy / Gnarls Barkley
You're Beautiful / James Blunt
Bad Day / Daniel Powter
Hot n Cold / Katy Perry
Love Story / Taylor Swift
You Belong with Me / Taylor Swift
Complicated / Avril Lavigne
* Hung Up / Madonna
* Bleeding Love / Leona Lewis
I'm Yours / Jason Mraz
I Kissed a Girl / Katy Perry
Sk8er Boi / Avril Lavigne
Hollaback Girl / Gwen Stefani
Big Girls Don't Cry / Fergie
Disturbia / Rihanna
Since U Been Gone / Kelly Clarkson
A Thousand Miles / Vanessa Carlton
Paparazzi / Lady Gaga
Party in the U.S.A. / Miley Cyrus
* Fireflies / Owl City
* Valerie / Mark Ronson, Amy Winehouse`,
rap:`
Crazy in Love / Beyoncé, Jay-Z
Single Ladies / Beyoncé
Halo / Beyoncé
Hey Ya! / OutKast
Lose Yourself / Eminem
* Stan / Eminem, Dido
In da Club / 50 Cent
Yeah! / Usher
* Dilemma / Nelly, Kelly Rowland
* Where Is the Love? / Black Eyed Peas
I Gotta Feeling / Black Eyed Peas
Stronger / Kanye West
Hot in Herre / Nelly
Gold Digger / Kanye West
Low / Flo Rida
Irreplaceable / Beyoncé
Without Me / Eminem
The Real Slim Shady / Eminem
Ms. Jackson / OutKast
Candy Shop / 50 Cent
Drop It Like It's Hot / Snoop Dogg, Pharrell Williams
Empire State of Mind / Jay-Z, Alicia Keys
Fallin' / Alicia Keys
* No One / Alicia Keys
Family Affair / Mary J. Blige
* Work It / Missy Elliott
* Get Ur Freak On / Missy Elliott
* 99 Problems / Jay-Z
We Belong Together / Mariah Carey
Survivor / Destiny's Child
Temperature / Sean Paul`,
rock:`
Mr. Brightside / The Killers
Seven Nation Army / The White Stripes
Yellow / Coldplay
* Fix You / Coldplay
Viva la Vida / Coldplay
In the End / Linkin Park
Numb / Linkin Park
Bring Me to Life / Evanescence
American Idiot / Green Day
Boulevard of Broken Dreams / Green Day
* Chasing Cars / Snow Patrol
* Use Somebody / Kings of Leon
* How You Remind Me / Nickelback
* Feel Good Inc. / Gorillaz
* Clocks / Coldplay
* The Scientist / Coldplay
Take Me Out / Franz Ferdinand
Welcome to the Black Parade / My Chemical Romance
Beautiful Day / U2
* Chop Suey! / System of a Down
How to Save a Life / The Fray
Sex on Fire / Kings of Leon
* Kryptonite / 3 Doors Down
By the Way / Red Hot Chili Peppers
Somebody Told Me / The Killers
* I Bet You Look Good on the Dancefloor / Arctic Monkeys
* Supermassive Black Hole / Muse
Sugar, We're Goin Down / Fall Out Boy`,
dance:`
* Murder on the Dancefloor / Sophie Ellis-Bextor
One More Time / Daft Punk
Harder, Better, Faster, Stronger / Daft Punk
* Satisfaction / Benny Benassi
* Call on Me / Eric Prydz
When Love Takes Over / David Guetta, Kelly Rowland
* World, Hold On / Bob Sinclar
Love Generation / Bob Sinclar
Heaven / DJ Sammy
Dragostea Din Tei / O-Zone
Axel F / Crazy Frog
Everytime We Touch / Cascada
Evacuate the Dancefloor / Cascada`},
 2010:{
pop:`
Rolling in the Deep / Adele
Someone Like You / Adele
Hello / Adele
Uptown Funk / Mark Ronson, Bruno Mars
Just the Way You Are / Bruno Mars
* Grenade / Bruno Mars
Shape of You / Ed Sheeran
Thinking Out Loud / Ed Sheeran
Perfect / Ed Sheeran
Call Me Maybe / Carly Rae Jepsen
Firework / Katy Perry
Roar / Katy Perry
Shake It Off / Taylor Swift
Blank Space / Taylor Swift
Happy / Pharrell Williams
Royals / Lorde
Wrecking Ball / Miley Cyrus
Moves like Jagger / Maroon 5, Christina Aguilera
* Sugar / Maroon 5
Somebody That I Used to Know / Gotye, Kimbra
What Makes You Beautiful / One Direction
* Story of My Life / One Direction
Counting Stars / OneRepublic
Chandelier / Sia
Diamonds / Rihanna
All of Me / John Legend
* Stay with Me / Sam Smith
Baby / Justin Bieber
Sorry / Justin Bieber
* Can't Feel My Face / The Weeknd
Bad Guy / Billie Eilish
* Thank U, Next / Ariana Grande
Havana / Camila Cabello
* New Rules / Dua Lipa
Shallow / Lady Gaga, Bradley Cooper
Someone You Loved / Lewis Capaldi
Dance Monkey / Tones and I
* Born This Way / Lady Gaga
Dark Horse / Katy Perry
Set Fire to the Rain / Adele
Skyfall / Adele
Locked Out of Heaven / Bruno Mars
* Treasure / Bruno Mars
Cheap Thrills / Sia
Love Yourself / Justin Bieber
Timber / Pitbull, Kesha
Señorita / Shawn Mendes, Camila Cabello
7 Rings / Ariana Grande
Look What You Made Me Do / Taylor Swift
Let Her Go / Passenger
All About That Bass / Meghan Trainor
* Attention / Charlie Puth`,
dance:`
Get Lucky / Daft Punk, Pharrell Williams
Party Rock Anthem / LMFAO
Wake Me Up / Avicii
* Titanium / David Guetta, Sia
We Found Love / Rihanna, Calvin Harris
Closer / The Chainsmokers, Halsey
Levels / Avicii
Hey Brother / Avicii
Don't You Worry Child / Swedish House Mafia
* Clarity / Zedd, Foxes
Lean On / Major Lazer, DJ Snake, MØ
* Animals / Martin Garrix
Turn Down for What / DJ Snake, Lil Jon
* Latch / Disclosure, Sam Smith
This Is What You Came For / Calvin Harris, Rihanna
Summer / Calvin Harris
* Feel So Close / Calvin Harris
Faded / Alan Walker
Something Just Like This / The Chainsmokers, Coldplay
Rather Be / Clean Bandit, Jess Glynne
Rockabye / Clean Bandit, Sean Paul, Anne-Marie
Gangnam Style / PSY`,
rock:`
Radioactive / Imagine Dragons
Believer / Imagine Dragons
* Take Me to Church / Hozier
* Stressed Out / Twenty One Pilots
Thunder / Imagine Dragons
Pumped Up Kicks / Foster the People
* Ho Hey / The Lumineers
* Riptide / Vance Joy
Do I Wanna Know? / Arctic Monkeys
* R U Mine? / Arctic Monkeys
Lonely Boy / The Black Keys
Safe and Sound / Capital Cities
Demons / Imagine Dragons
Ride / Twenty One Pilots
Heathens / Twenty One Pilots
* Little Talks / Of Monsters and Men
I Will Wait / Mumford & Sons
Sweater Weather / The Neighbourhood
* The Less I Know the Better / Tame Impala
Feel It Still / Portugal. The Man
* Centuries / Fall Out Boy
A Sky Full of Stars / Coldplay
Paradise / Coldplay
Pompeii / Bastille
We Are Young / fun., Janelle Monáe`,
rap:`
* Hotline Bling / Drake
Old Town Road / Lil Nas X
* God's Plan / Drake
Starships / Nicki Minaj
Thrift Shop / Macklemore & Ryan Lewis
Can't Hold Us / Macklemore & Ryan Lewis
Humble / Kendrick Lamar
* Alright / Kendrick Lamar
Sicko Mode / Travis Scott
In My Feelings / Drake
One Dance / Drake
Bodak Yellow / Cardi B
I Like It / Cardi B, Bad Bunny, J Balvin
Super Bass / Nicki Minaj
Sunflower / Post Malone, Swae Lee
Rockstar / Post Malone, 21 Savage
* Black and Yellow / Wiz Khalifa
See You Again / Wiz Khalifa, Charlie Puth
Love the Way You Lie / Eminem, Rihanna
* Not Afraid / Eminem
* Formation / Beyoncé
Run the World (Girls) / Beyoncé
Work / Rihanna, Drake
Fancy / Iggy Azalea, Charli XCX
* Trap Queen / Fetty Wap
Truth Hurts / Lizzo`},
 2020:{
pop:`
Save Your Tears / The Weeknd
Levitating / Dua Lipa
* Houdini / Dua Lipa
Dance the Night / Dua Lipa
As It Was / Harry Styles
Drivers License / Olivia Rodrigo
Vampire / Olivia Rodrigo
Cardigan / Taylor Swift
* Willow / Taylor Swift
Anti-Hero / Taylor Swift
* Fortnight / Taylor Swift, Post Malone
Flowers / Miley Cyrus
Easy on Me / Adele
Bad Habits / Ed Sheeran
* Shivers / Ed Sheeran
Stay / The Kid LAROI, Justin Bieber
Peaches / Justin Bieber
Dynamite / BTS
Butter / BTS
About Damn Time / Lizzo
Unholy / Sam Smith, Kim Petras
Texas Hold 'Em / Beyoncé
Rain on Me / Lady Gaga, Ariana Grande
Abracadabra / Lady Gaga
Die with a Smile / Lady Gaga, Bruno Mars
APT. / ROSÉ, Bruno Mars
Espresso / Sabrina Carpenter
Please Please Please / Sabrina Carpenter
Birds of a Feather / Billie Eilish
* Therefore I Am / Billie Eilish
What Was I Made For? / Billie Eilish
Beautiful Things / Benson Boone
* Lose Control / Teddy Swims
A Bar Song (Tipsy) / Shaboozey
Good Luck, Babe! / Chappell Roan
Calm Down / Rema
Ordinary / Alex Warren
* Messy / Lola Young
Golden / HUNTR/X
Manchild / Sabrina Carpenter
Physical / Dua Lipa
* Training Season / Dua Lipa
Karma / Taylor Swift
The Fate of Ophelia / Taylor Swift
* Lavender Haze / Taylor Swift
Deja Vu / Olivia Rodrigo
* Traitor / Olivia Rodrigo
Happier Than Ever / Billie Eilish
Wildflower / Billie Eilish
* Late Night Talking / Harry Styles
We Can't Be Friends / Ariana Grande
Pink Pony Club / Chappell Roan
Hot to Go! / Chappell Roan
That's So True / Gracie Abrams`,
rock:`
Good 4 U / Olivia Rodrigo
Heat Waves / Glass Animals
Too Sweet / Hozier
* Stick Season / Noah Kahan
Beggin' / Måneskin
* I Wanna Be Your Slave / Måneskin
Enemy / Imagine Dragons, JID
Bones / Imagine Dragons
The Emptiness Machine / Linkin Park
* Heavy Is the Crown / Linkin Park
* Bad Idea Right? / Olivia Rodrigo`,
rap:`
* Montero / Lil Nas X
* Industry Baby / Lil Nas X, Jack Harlow
Not Like Us / Kendrick Lamar
Paint the Town Red / Doja Cat
* Kill Bill / SZA
Woman / Doja Cat
Luther / Kendrick Lamar, SZA
Snooze / SZA
* Cuff It / Beyoncé
* The Box / Roddy Ricch
Super Freaky Girl / Nicki Minaj
First Class / Jack Harlow
Leave the Door Open / Silk Sonic
Kiss Me More / Doja Cat, SZA
* Good Days / SZA
* Essence / Wizkid, Tems`,
dance:`
I'm Good (Blue) / David Guetta, Bebe Rexha
* Break My Soul / Beyoncé
Cold Heart / Elton John, Dua Lipa`},
},
};
