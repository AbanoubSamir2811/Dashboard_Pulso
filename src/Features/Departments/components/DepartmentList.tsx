import DepartementItem from "./DepartementItem";

export default function DepartmentList({
  onSelectedItem,
  SelectedItem,
  onDelete,
  departments,
}) {
  const departmentList = departments.map((e, i) => (
    <DepartementItem
      isSelected={SelectedItem?.id == e?.id}
      name={e?.name}
      onSelected={() => {
        onSelectedItem(e);
      }}
      onDelete={() => {
        onDelete(e?.id);
      }}
    />
  ));
  return (
    <>
      <div className="flex gap-[1rem] flex-col mt-[2rem]">{departmentList}</div>
    </>
  );
}
