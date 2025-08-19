import './Main.css'
import data from '../../data/data.json'
import {Article} from '../../components/Article'


export const Main = () => {
    return (
        <div className='main'>
            {
                 data.map((item) => (<Article { ...item} key = {item.id}/>))
             }
        </div>
    )
}