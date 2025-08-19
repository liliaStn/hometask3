import './Sidebar.css'
import data from '../../data/data.json'
import { Topic } from '../../components/Topic'


export const Sidebar = () => {
    return (
        <div className='sidebar'>
            <nav>
                <ul>
                    {
                        data.map((item) => (<Topic { ...item} key = {item.id}/>))
                    }

                </ul>
            </nav>
            
        </div>
    )
}