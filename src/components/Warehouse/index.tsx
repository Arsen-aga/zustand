import ListItems from '../ListItems';
import { useWarehouseItems } from '../../store/selectors';

const Warehouse = () => {

  const warehouseItems = useWarehouseItems();

  return (
    <div className="container">
      <h1>Склад</h1>

      <div>
        <ListItems vegetables={warehouseItems || []} place="warehouse" />
        <br />
      </div>
    </div>
  );
};

export default Warehouse;