import { Button, Modal, Spinner } from "flowbite-react";
import { HiOutlineExclamationCircle } from "react-icons/hi";

export function AppAlertModal({
  openModal,
  setOpenModal,
  onClickOk,
  isLoading = false,
  message = "Are you sure you want to delete this Blog?",
}) {
  return (
    <>
      <Modal
        show={openModal}
        size="md"
        onClose={() => setOpenModal(false)}
        popup
      >
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              {message}
            </h3>

            <div className="flex justify-center gap-4">
              <Button color="failure" onClick={() => onClickOk()}>
                {"Yes, I'm sure"}
              </Button>
              <Button color="gray" onClick={() => setOpenModal(false)}>
                No, cancel
              </Button>
            </div>

            {isLoading && (
              <Spinner
                className="mt-[2rem]"
                aria-label="Extra large spinner example"
                size="xl"
              />
            )}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
