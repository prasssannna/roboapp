import Card from './Card';

const CardList = ({robots}) => {    
    /*if (true) {
        throw new Error('Errrrrrrrrr')
    }*/
    const cardComponent = robots.map((r,i) => {
        return <Card key={r.id} id={r.id} name = {r.name} email = {r.email} />
    } );

    return  (
        <div>
            {cardComponent}
        </div>
    );

}
export default CardList;