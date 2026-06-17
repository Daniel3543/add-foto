import React, { useState } from 'react';
import photo from './1.jpg';
import { AiFillDelete } from 'react-icons/ai';
import Zoom from 'react-medium-image-zoom';

export default function Get() {
    // Զանգավծի Ներսում ենք Պահում Վերցված Նկարներին;
    const [image, set_image] = useState([]);

    // Ինչպես Վերցնել Համակարգչի Տվյալներին;
    const image_change = (event) => {
        const files = Array.from(event.target.files);

        const new_images = files.map((elem, index) => ({
            elem, // Orginal Name;
            hasce: URL.createObjectURL(elem), // Նկարի Նոր Լինկային Անունը;
            id: Math.random()
        }));

        set_image((prev) => [...prev, ...new_images]);

    }

    const remove_detal = (id) => {
        set_image((prev) => {
            const up_date = prev.filter((pictures) => pictures.id !== id);
            const removed = prev.find((pictures) => pictures.id === id);
                
            if(removed) {
                URL.revokeObjectURL(removed.hasce);
            }
            
            return up_date;
        });
    }


    return (
        <div className='carcas'>

            <form>
                <label>
                    Ավելացնել Նկարներ Համակարգչից և Հեռախոսից
                    <input type="file" onChange={image_change} multiple accept='image/*' />
                </label>
            </form>

            <div className="section">
                {
                    image.map((elem, index) => {
                        return (
                            <div className="detal" key={elem.id}>
                                <Zoom>
                                    <img src={elem.hasce} alt="" />
                                </Zoom>
                                <button onClick={() => {remove_detal(elem.id)}}>
                                    <AiFillDelete />
                                </button>
                            </div>
                        )
                    })
                }
            </div>

        </div>
    )
}

// multiple > Ընտրել;
// accept='image/*' > Մաիյն Նկարներ;

