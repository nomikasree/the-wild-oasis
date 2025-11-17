import styled from "styled-components";
import PropTypes from "prop-types";
import { formatCurrency } from "../../utils/helpers";
import CreateCabinForm from "./CreateCabinForm";
import { useDeleteCabin } from "./UseDeleteCabin";
import { HiPencil, HiSquare2Stack, HiTrash } from "react-icons/hi2";
import { useCreateCabin } from "./useCreateCabin";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
// Styled components
// const TableRow = styled.div`
//   display: grid;
//   grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr 1fr 1fr;
//   column-gap: 2.4rem;
//   align-items: center;
//   padding: 1.4rem 2.4rem;

//   &:not(:last-child) {
//     border-bottom: 1px solid var(--color-grey-100);
//   }
// `;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5) translateX(-7px);
`;

const CabinName = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

// Main component
export default function CabinRow({ cabin }) {
  // const [showForm, setShowForm] = useState(false);
  const { isDeleting, deleteCabin } = useDeleteCabin();
  const { isCreating, createCabin } = useCreateCabin();

  const {
    id: cabinId,
    name,
    maxCapacity,
    regularPrice,
    discountPrice,
    description,
    image,
  } = cabin;

  function handleDuplicate() {
    createCabin({
      name: `Copy of ${name}`,
      maxCapacity,
      regularPrice,
      discountPrice,
      description,
      image,
    });
  }

  return (
    <Table.Row>
      <Img src={image} alt={`Cabin ${name}`} />
      <CabinName>{name}</CabinName>
      <div>Fits up to {maxCapacity} guests</div>
      <Price>{formatCurrency(regularPrice)}</Price>
      {discountPrice ? (
        <Discount>{formatCurrency(discountPrice)}</Discount>
      ) : (
        <span>&mdash;</span>
      )}
      <button disabled={isCreating} onClick={handleDuplicate}>
        <HiSquare2Stack />
      </button>

      <Modal>
        <Modal.Open opens="edit">
          <button>
            <HiPencil />
          </button>
        </Modal.Open>
        <Modal.Window name="edit">
          <CreateCabinForm cabinToEdit={cabin} />
        </Modal.Window>
        <Modal.Open opens="delete">
          <button>
            <HiTrash />
          </button>
        </Modal.Open>
        <Modal.Window name="delete">
          <ConfirmDelete
            resourceName="cabins"
            disabled={isDeleting}
            onConfirm={() => deleteCabin(cabinId)}
          />
        </Modal.Window>
      </Modal>
      <Menus.Menu>
        <Menus.Toggle id={cabin.id} />
        <Menus.List id={cabin.id}>
          <Menus.Button icon={<HiSquare2Stack />} onClick={handleDuplicate}>
            Duplicate
          </Menus.Button>
          <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
          <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
        </Menus.List>
      </Menus.Menu>
    </Table.Row>
  );
}

// PropTypes validation
CabinRow.propTypes = {
  cabin: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    maxCapacity: PropTypes.number.isRequired,
    regularPrice: PropTypes.number.isRequired,
    discountPrice: PropTypes.number,
    image: PropTypes.string,
  }).isRequired,
};
