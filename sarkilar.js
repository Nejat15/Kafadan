/* Şarkı desteleri / Song decks
   Her satır bir kart: Şarkı adı / Sanatçı      One card per line: Title / Artist
   Başında * olanlar daha zor: altın kart onlardan çıkar. / * marks the harder ones, used for the golden card.
   Türkçe ayarda tr, English ayarında en kullanılır. */
const SARKILAR={tr:{2000:`
Kuzu Kuzu / Tarkan
Hüp / Tarkan
Dudu / Tarkan
Gülümse Kaderine / Tarkan
* Arada Bir / Tarkan
Pare Pare / Tarkan
Everyway That I Can / Sertab Erener
* Aşk Ölmez, Biz Ölürüz / Sertab Erener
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
Düm Tek Tek / Hadise
Shake It Up Şekerim / Kenan Doğulu
Çakkıdı / Kenan Doğulu
* Süper Star / Sibel Tüzün
* For Real / Athena
Of Of / Gülşen
Yurtta Aşk Cihanda Aşk / Gülşen
Paramparça / Teoman
Gönülçelen / Teoman
* Renkli Rüyalar Oteli / Teoman
Kupa Kızı ve Sinek Valesi / Teoman
Afili Yalnızlık / Emre Aydın
Belki Bir Gün Özlersin / Emre Aydın
* Can Kırıkları / Şebnem Ferah
* Mayın Tarlası / Şebnem Ferah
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
Neyim Var Ki / Ceza, Sagopa Kajmer
* Rapstar / Ceza
Hele Bi Gel / Pinhani
* Elalem / Gripin
Depresyondayım / Göksel`,2010:`
Öp / Tarkan
Adımı Kalbine Yaz / Tarkan
Yolla / Tarkan
Beni Çok Sev / Tarkan
Hoşçakal / Emre Aydın
İsyan / Halil Sezai
Pembe Mezarlık / Model
Değmesin Ellerimiz / Model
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
We Could Be the Same / maNga
* Love Me Back / Can Bonomo
* Geceler / Ezhel
AYA / Murda, Ezhel
Derdim Olsun / Reynmen
Leila / Reynmen
Mekanın Sahibi / Norm Ender
* Susamam / Şanışer ve diğerleri
Eteği Belinde / Manuş Baba
* Es / Mustafa Ceceli
* İstersen / Buray
Adeyyo / Ece Seçkin
Bağdat / Ayla Çelik
Günah Benim / Eypio, Burak King
Okyanus / Derya Uluğ
* Saçlar / Kalben
Ben Yoruldum Hayat / Mümin Sarıkaya
* Boş Gemiler / Yüzyüzeyken Konuşuruz`,2020:`
Bi' Tek Ben Anlarım / KÖFN
Yakışıklı / KÖFN, Simge, Salman Tin
Bi Sonraki Hayatımda Gel / Ezhel, Murda
Bul Beni / Ezhel
Martılar / Edis
Arıyorum / Edis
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
Cıstak / Era7capone, Batuflex, Narco
* Dale Don Dale / ElMusto
Sezen Aksu / Lvbel C5
Doğuştan Beri Haklıyım / Lvbel C5
Sevmeyi Denemedin / BLOK3
Vur / BLOK3
Napıyosun Mesela? / BLOK3
Keşke / BLOK3, Ati242
Sana Güvenmiyorum / Dedublüman, Aleyna Tilki
* Retrograde / Aleyna Tilki
* Renklensin / Reynmen
* Zamansızdık / manifest
Ali Cabbar / Emir Can İğrek`},
en:{2000:`
Oops!... I Did It Again / Britney Spears
Toxic / Britney Spears
Can't Get You Out of My Head / Kylie Minogue
Crazy in Love / Beyoncé, Jay-Z
Single Ladies / Beyoncé
Halo / Beyoncé
Umbrella / Rihanna, Jay-Z
Don't Stop the Music / Rihanna
Just Dance / Lady Gaga
Poker Face / Lady Gaga
Bad Romance / Lady Gaga
Hey Ya! / OutKast
Whenever, Wherever / Shakira
Hips Don't Lie / Shakira
Lose Yourself / Eminem
* Stan / Eminem, Dido
In da Club / 50 Cent
Yeah! / Usher
* Dilemma / Nelly, Kelly Rowland
Mr. Brightside / The Killers
Seven Nation Army / The White Stripes
Yellow / Coldplay
* Fix You / Coldplay
Viva la Vida / Coldplay
* Where Is the Love? / Black Eyed Peas
I Gotta Feeling / Black Eyed Peas
* Cry Me a River / Justin Timberlake
SexyBack / Justin Timberlake
Rehab / Amy Winehouse
Back to Black / Amy Winehouse
* Crazy / Gnarls Barkley
In the End / Linkin Park
Numb / Linkin Park
Bring Me to Life / Evanescence
American Idiot / Green Day
Boulevard of Broken Dreams / Green Day
You're Beautiful / James Blunt
Bad Day / Daniel Powter
Hot n Cold / Katy Perry
Love Story / Taylor Swift
You Belong with Me / Taylor Swift
Complicated / Avril Lavigne
* Hung Up / Madonna
* Bleeding Love / Leona Lewis
I'm Yours / Jason Mraz
* Chasing Cars / Snow Patrol
* Use Somebody / Kings of Leon
* How You Remind Me / Nickelback
* Feel Good Inc. / Gorillaz
Stronger / Kanye West`,2010:`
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
Get Lucky / Daft Punk, Pharrell Williams
Royals / Lorde
Wrecking Ball / Miley Cyrus
Party Rock Anthem / LMFAO
Moves like Jagger / Maroon 5, Christina Aguilera
* Sugar / Maroon 5
Somebody That I Used to Know / Gotye, Kimbra
What Makes You Beautiful / One Direction
* Story of My Life / One Direction
Wake Me Up / Avicii
Counting Stars / OneRepublic
Radioactive / Imagine Dragons
Believer / Imagine Dragons
Chandelier / Sia
* Titanium / David Guetta, Sia
Diamonds / Rihanna
We Found Love / Rihanna, Calvin Harris
All of Me / John Legend
* Take Me to Church / Hozier
* Stay with Me / Sam Smith
Baby / Justin Bieber
Sorry / Justin Bieber
* Hotline Bling / Drake
* Can't Feel My Face / The Weeknd
Old Town Road / Lil Nas X
Bad Guy / Billie Eilish
* Thank U, Next / Ariana Grande
Havana / Camila Cabello
* New Rules / Dua Lipa
Closer / The Chainsmokers, Halsey
* Stressed Out / Twenty One Pilots
Shallow / Lady Gaga, Bradley Cooper
Someone You Loved / Lewis Capaldi
Dance Monkey / Tones and I
* Born This Way / Lady Gaga`,2020:`
Save Your Tears / The Weeknd
Levitating / Dua Lipa
* Houdini / Dua Lipa
Dance the Night / Dua Lipa
As It Was / Harry Styles
Drivers License / Olivia Rodrigo
Good 4 U / Olivia Rodrigo
Vampire / Olivia Rodrigo
Cardigan / Taylor Swift
* Willow / Taylor Swift
Anti-Hero / Taylor Swift
* Fortnight / Taylor Swift, Post Malone
Flowers / Miley Cyrus
Easy on Me / Adele
Bad Habits / Ed Sheeran
* Shivers / Ed Sheeran
Heat Waves / Glass Animals
Stay / The Kid LAROI, Justin Bieber
Peaches / Justin Bieber
* Montero / Lil Nas X
* Industry Baby / Lil Nas X, Jack Harlow
Dynamite / BTS
Butter / BTS
About Damn Time / Lizzo
Unholy / Sam Smith, Kim Petras
I'm Good (Blue) / David Guetta, Bebe Rexha
* Break My Soul / Beyoncé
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
Too Sweet / Hozier
* Lose Control / Teddy Swims
A Bar Song (Tipsy) / Shaboozey
Not Like Us / Kendrick Lamar
Good Luck, Babe! / Chappell Roan
* Stick Season / Noah Kahan
Paint the Town Red / Doja Cat
* Kill Bill / SZA
Calm Down / Rema
Ordinary / Alex Warren
Cold Heart / Elton John, Dua Lipa
* Messy / Lola Young`}};
