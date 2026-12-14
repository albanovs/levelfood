import './home.css'
import main from '../../img/main.png'
import arrow from '../../img/arrow.svg'
import { product } from '../../data'
import Card from '../../components/card/card'

function HomePage() {

    const blocks = [
        { name: "Профессионализм", desc: "Квалифицированные сотрудники с многолетним опытом работы " },
        { name: "Цена-качество", desc: "Оптимальное соотношение стоимости и качества премиальной продукции" },
        { name: "Опт и розница", desc: "Работаем как с оптовыми поставками, так и с розничной доставкой" },
        { name: "Гарантии", desc: "Долгосрочные гарантии на свежесть и качество продукции" },
        { name: "Особые условия", desc: "Специальные условия для постоянных клиентов и партнеров" },
        { name: "Высокий сервис", desc: "Индивидуальный подход и высокий уровень обслуживания клиентов" },
    ]

    return (
        <div className='home-page'>
            <div className='main'>
                <div>
                    <h1>Level food - ваши качественные поставки премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в сфере
                        ресторанного бизнеса (Horeca)
                        с индивидуальным подходом к каждому клиенту</p>
                    <button>Сделать заказ</button>
                </div>
                <img src={main} alt="" />
            </div>

            <div className='container-block'>
                {
                    blocks.map(item => (
                        <div className='item'>
                            <img src={arrow} alt="" />
                            <h3>{item.name}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))
                }
            </div>

            <div className='container-card'>
                <div className='card-title'>
                    <h2>Товары</h2>
                    <a href="">Смотреть все</a>
                </div>
                <div className='products'>
                    {
                        product.map(item => <Card data={item} />)
                    }
                </div>
            </div>

            <div className='about'>

            </div>

        </div>
    )
}

export default HomePage;