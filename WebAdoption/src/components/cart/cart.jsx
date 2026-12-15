import '../../assets/styles/components/_cart.css'
import { useDispatch, useSelector } from 'react-redux';
import { setNotice, setPets } from '../../redux/Slices/cartSlice';

const petLabel = (pet) => pet.name || "tu nuevo amigo";

const joinNames = (names) => {
    if (names.length === 1) return names[0];
    return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`;
};

const Cart =({onClose})=>{

    const dispatch = useDispatch();
    const pets = useSelector(state => state.cart.pets);
    const petList = Array.isArray(pets) ? pets : [];
    console.log('Pets',pets)

    const handleClose =()=>{
        onClose();
    }

    const handleAdopt = () => {
        if (petList.length === 0) return;
        const names = petList.map(petLabel);
        const several = names.length > 1;
        dispatch(setNotice({
            title: "¡Solicitud enviada!",
            text: `Recibimos tu interés por ${joinNames(names)}. El siguiente paso es visitar el refugio para ${several ? "conocerlos" : "conocerlo"} en persona, completar la solicitud y realizar una entrevista breve. Después firmas el contrato de adopción y ${several ? "te los llevas" : "te lo llevas"} a casa.`,
        }));
    };
    
    return(
        <>
        <div className='cart__overlay' onClick={handleClose}>
        <div className="cart__container" onClick={(e) => e.stopPropagation()}>
            <div className="cart__header">
                <img className='cart__header--image--cat' src="https://i.pinimg.com/736x/e7/71/83/e77183e399b9b6754f3f5a29f365c1db.jpg" alt="" />
                <h2 className='cart__header--title'>Conoce a tus nuevos amigos de 4 patas</h2>
                
            </div>
            <div className="cart__body">
                <ul className='cart__body--listpets'>
                {petList.length > 0 ? (
                    petList.map(pet => (
                        <li key={pet.id} className="cart__body--listpets-pet">
                            <img src={pet.url} alt={pet.name || 'Mascota en adopción'} loading="lazy" decoding="async" />
                            <p>{pet.name || 'Nombre no disponible'}</p>
                            <p>{pet.life_span || 'Edad no disponible'}</p>
                        </li>
                    ))
                ) : (
                    <p>No hay mascotas en el carrito.</p>
                )}
                </ul>
            </div>
            <div className="cart__footer--actions">
                    <button type="button" className='cart__footer--btn-adoption' onClick={handleAdopt}>Adoptar</button>
                    <button className='cart__footer--btn-continue' onClick={handleClose}>Seguir explorando</button>
            </div>
        </div>
        </div>
        </>
    )
};
export default Cart;