import { useEffect, useState } from "react";
import { CatService } from "../../services/cat/catService";
import { useSelector, useDispatch } from "react-redux";
import { setCatById, setCats } from "../../redux/Slices/catSlice";
import Card from "../../components/card";
import '../../assets/styles/pages/_pets.css';

const Cats = ()=>{
    const dispatch = useDispatch();
    const cats = useSelector(state => state.cat.cats);
    const catList = Array.isArray(cats) ? cats : [];
    const catService = new CatService;
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchCats = async()=>{
            try{
                const data = await catService.getCats();
                dispatch(setCats(data));
            }catch(e){
                console.error('Error fetching cats:', e);
            } finally {
                setLoading(false);
            }
        };
        fetchCats();
    },[dispatch]);

    const handleSelect = async(catId) =>{
        try{
            const dataById = await catService.getCatById(catId);
            dispatch(setCatById(dataById))
        }catch(e){
            console.error("Error fetching cat by id:", e);
        }
    }

    return(
        <section className="pets__page">
            <h1 className="pets__title">Gatos en adopción</h1>
            {loading && catList.length === 0 ? (
                <div className="pets__skeleton" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, index) => (
                        <div className="pets__skeleton-card" key={index} />
                    ))}
                </div>
            ) : (
                <div className="page__cats">
                    {catList.map(cat =>(
                        <Card
                            key={cat.id}
                            onOpenModal={()=>handleSelect(cat.id)}
                            dataPet={cat}
                        />
                    ))}
                </div>
            )}
        </section>
    )
};

export default Cats;
