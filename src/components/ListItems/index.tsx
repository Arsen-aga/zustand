import { VegetableItem } from '../../types/types';
import Item from '../Item';
import styles from './styles.module.css';

interface ListItemsProps {
  vegetables: VegetableItem[];
  place?: 'warehouse' | 'cart';
}

const ListItems = ({ vegetables, place }: ListItemsProps) => {


  if(!vegetables || vegetables.length === 0) return <div>No vegetables</div>;

  return (
    <div className={styles.listItems}>
      {vegetables.map((vegetable: VegetableItem) => vegetable?.quantity === 0 ? '' : <Item key={vegetable.id} vegetable={vegetable} place={place} />)}
    </div>
  );
};

export default ListItems;
