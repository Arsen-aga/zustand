import { useWarehouse } from '../store/selectors';
import ListItems from './ListItems';


const Warehouse = () => {

  const warehouse = useWarehouse();

  return (
    <div className="container">
      <h1>Склад</h1>

      <div>
        <ListItems vegetables={warehouse?.items} />
      </div>
    </div>
  );
};

export default Warehouse;