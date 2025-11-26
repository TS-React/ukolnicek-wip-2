import './Item.css'

export type ItemData = {
  title: string;
  description: string;
  done: boolean;
}

type ItemProps = ItemData

export function Item({ title, description, done }: ItemProps) {
  return (
    <li className={done ? 'item item--done' : 'item'}>
      <p className="item__title"><strong>{title}</strong></p>
      <p className="item__description">{description}</p>
    </li>
  )
}
