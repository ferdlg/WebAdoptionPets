import { useEffect, useState } from "react";
import { DogService } from "../../services/dog/dogService";
import { useSelector, useDispatch } from "react-redux";
import { setDogById, setDogs } from "../../redux/Slices/dogSlice";
import Card from "../../components/card";
import '../../assets/styles/pages/_pets.css';

const Dogs = ()=>{
    const dispatch = useDispatch();
    const dogs = useSelector(state => state.dog.dogs);
    const dogList = Array.isArray(dogs) ? dogs : [];
    const dogService = new DogService;
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchDogs = async()=>{
            try{
                const data = await dogService.getDogs();
                dispatch(setDogs(data));
            }catch(e){
                console.error('Error fetching dogs:', e);
            } finally {
                setLoading(false);
            }
        };
        fetchDogs();
    },[dispatch]);

    const handleSelect = async(dogId) =>{
        try{
            const dataById = await dogService.getDogById(dogId);
            dispatch(setDogById(dataById));
        }catch(e){
            console.error("Error fetching dog by id:", e);
        }
    }

    return(
        <section className="pets__page">
            <h1 className="pets__title">Perros en adopción</h1>
            {loading && dogList.length === 0 ? (
                <div className="pets__skeleton" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, index) => (
                        <div className="pets__skeleton-card" key={index} />
                    ))}
                </div>
            ) : (
                <div className="page__dogs">
                    {dogList.map(dog =>(
                        <Card
                            key={dog.id}
                            onOpenModal={()=>handleSelect(dog.id)}
                            dataPet={dog}
                        />
                    ))}
                </div>
            )}
        </section>
    )
};

export default Dogs;
