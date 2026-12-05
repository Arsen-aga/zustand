import { VegetableItem } from '../../types/types';
import Item from '../Item';
import styles from './styles.module.css';

interface ListItemsProps {
  vegetables: VegetableItem[];
}

const ListItems = ({ vegetables }: ListItemsProps) => {


  if(!vegetables || vegetables.length === 0) return <div>No vegetables</div>;

  return (
    <div className={styles.listItems}>
      {vegetables.map((vegetable: VegetableItem) => <Item key={vegetable.id} vegetable={vegetable} />)}
    </div>
  );
};

export default ListItems;
