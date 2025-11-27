import "./index.css";
import { useState } from "react";
import Logo from "./components/Logo";
import PackingList from "./components/PackingList";
import Form from "./components/Form";
import Stats from "./components/Stats";

export default function App() {
	const [items, setItems] = useState([]);

	function handleAddItems(item) {
		// no push mutation allowed. IMMUTABILITY
		setItems((items) => [...items, item]);
	}

	function handleDeleteItem(id) {
		setItems((items) => items.filter((item) => item.id !== id));
	}

	function handleToggleItem(id) {
		setItems((items) =>
			items.map((itemObj) =>
				itemObj.id === id ? { ...itemObj, packed: !itemObj.packed } : itemObj
			)
		);
	}
	function handleClearItems() {
		const confirmed = window.confirm(
			"Are you sure that you want to clear all items?"
		);
		if (confirmed) setItems([]);
	}
	return (
		<div className='app'>
			<Logo />
			<Form onAddItems={handleAddItems} />
			<PackingList
				items={items}
				onDeleteItem={handleDeleteItem}
				onToggleItem={handleToggleItem}
				onClearItems={handleClearItems}
			/>
			<Stats items={items} />
		</div>
	);
}
