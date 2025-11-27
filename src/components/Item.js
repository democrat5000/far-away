export default function Item({ itemObj, onDeleteItem, onToggleItem }) {
	return (
		<li>
			<input
				type='checkbox'
				value={itemObj.packed}
				onChange={() => onToggleItem(itemObj.id)}
			/>
			<span style={itemObj.packed ? { textDecoration: "line-through" } : {}}>
				{itemObj.description} {itemObj.quantity}
			</span>
			<button onClick={() => onDeleteItem(itemObj.id)}>❌</button>
		</li>
	);
}
