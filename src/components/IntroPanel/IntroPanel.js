// frontend/src/components/IntroPanel/IntroPanel.js

const IntroPanel = () => {
  return (
    <section id="description">
      <div className="main-header">
        <h1>О проекте<span className="anchor">🧷</span></h1>
      </div>

      {/* Введение — перенесено из IntroPanel */}
      <p>
        Приветствую!👋 Меня зовут Даниил и я - студент 4 курса НГУ👨‍🎓.
      </p>
      <p>
        В качестве своей <em>выпускной квалификационной работы</em> я решил создать датасет и переводчик между русским и эвенским языками. 
        Однако для приемлемой работы переводчика необходимо собрать паралельный корпус - для этого на сайте есть страницы для записи и просмотра пар предложений на обоих языках.
        Чтобы начать записывать пары предложений необходимо зарегистрироваться и войти в систему.
      </p>
      <p>Связаться со мной можно по почте: <b>d.makovetskii@g.nsu.ru</b></p>

      {/* Основное содержание */}
      <h2>Об эвенском языке<span className="anchor">🧷</span></h2>
      <p>
        <strong>Эве́нский язы́к</strong> (уст. ламутский) — язык эвенов, близок к эвенкийскому, нанайскому, удэгейскому. Относится к тунгусо-маньчжурской семье.
      </p>

      <div className="box">
        <p>
          <strong>Интересный факт:</strong> Эвены относятся к коренным малочисленным народам с численностью менее <em> 20 тыс</em>.
        </p>
      </div>

      <p>Полезные ссылки на статьи и работы:</p> 
      <p><a href="https://ru.wikipedia.org/wiki/Эвенский_язык" target="_blank" rel="noopener noreferrer">Википедия: Эвенский язык</a></p>
      <p><a href="https://postnauka.org/longreads/155219" target="_blank" rel="noopener noreferrer">ПостНаука: Эвенский язык</a></p>
      <p><a href="https://ru.ruwiki.ru/wiki/Эвенская_письменность" target="_blank" rel="noopener noreferrer">Рувики: Эвенская письменность</a></p>

      {/* Изображения — всегда в строку */}
      <div>
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Расселение_эвенов_2010.png/2560px-Расселение_эвенов_2010.png"
          alt="Расселение эвенов в РФ на 2010 год в % от общей численности этого народа в РФ"
          className="image-small"
        />
        <b>Расселение эвенов в РФ на 2010 год в % от общей численности этого народа в РФ</b>
        <img
          src="https://i.pinimg.com/736x/9a/6f/b2/9a6fb20006451318e4260394deb107fc.jpg"
          alt="Эвенский алфавит"
          className="image-small"
        />
        <b>Эвенский алфавит</b>
        <img
          src="https://upload.wikimedia.org/wikipedia/ru/timeline/9at0m8jx6i4t6ka2dbkpphzsjbvr20a.png"
          alt="Численность эвенов в России по годам"
          className="image-small"
        />
        <b>Численность эвенов в России по годам</b>
      </div>

      {/* Таблица */}
      <table>
        <thead>
          <tr>
            <th>Характеристика</th>
            <th>Русский</th>
            <th>Эвенский</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Число говорящих (2010 г.)</td>
            <td>137,5 млн</td>
            <td>5656</td>
          </tr>
          <tr>
            <td>Кол-во букв в алфавите (кириллица)</td>
            <td>33</td>
            <td>36</td>
          </tr>
          <tr>
            <td>Число падежей</td>
            <td>6</td>
            <td>13</td>
          </tr>
        </tbody>
      </table>

      <h2>О современных переводчиках<span className="anchor">🧷</span></h2>
      <p>Скоро появится информация и ссылки...</p>
    </section>
  );
};

export default IntroPanel;
