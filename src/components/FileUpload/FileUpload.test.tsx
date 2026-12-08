import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import FileUpload from "./FileUpload";

describe("FileUpload", () => {
  it("passes selected files to both callbacks", () => {
    const onChange = jest.fn();
    const onFilesChange = jest.fn();
    const file = new File(["content"], "document.txt", {
      type: "text/plain",
    });

    render(
      <FileUpload
        hint="TXT files"
        onChange={onChange}
        onFilesChange={onFilesChange}
      />,
    );

    fireEvent.change(screen.getByLabelText(/перетащи файл/i), {
      target: { files: [file] },
    });

    expect(onFilesChange).toHaveBeenCalledWith([file]);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("accepts dropped files", () => {
    const onFilesChange = jest.fn();
    const firstFile = new File(["first"], "first.txt");
    const secondFile = new File(["second"], "second.txt");

    render(<FileUpload multiple onFilesChange={onFilesChange} />);

    fireEvent.drop(screen.getByLabelText(/перетащи файл/i), {
      dataTransfer: { files: [firstFile, secondFile] },
    });

    expect(onFilesChange).toHaveBeenCalledWith([firstFile, secondFile]);
  });

  it("keeps only the first dropped file without multiple", () => {
    const onFilesChange = jest.fn();
    const firstFile = new File(["first"], "first.txt");
    const secondFile = new File(["second"], "second.txt");

    render(<FileUpload onFilesChange={onFilesChange} />);

    fireEvent.drop(screen.getByLabelText(/перетащи файл/i), {
      dataTransfer: { files: [firstFile, secondFile] },
    });

    expect(onFilesChange).toHaveBeenCalledWith([firstFile]);
  });

  it("does not add the same file more than once", () => {
    const onFilesChange = jest.fn();
    const firstFile = new File(["same"], "same.txt", { lastModified: 100 });
    const duplicate = new File(["same"], "same.txt", { lastModified: 100 });
    const secondFile = new File(["second"], "second.txt", {
      lastModified: 200,
    });

    render(<FileUpload multiple onFilesChange={onFilesChange} />);

    const input = screen.getByLabelText(/перетащи файл/i);
    fireEvent.drop(input, {
      dataTransfer: { files: [firstFile] },
    });
    fireEvent.drop(input, {
      dataTransfer: { files: [duplicate, secondFile] },
    });

    expect(onFilesChange).toHaveBeenLastCalledWith([firstFile, secondFile]);
    expect(screen.getByText("Выбрано файлов: 2")).toBeInTheDocument();
  });

  it("does not accept dropped files when disabled", () => {
    const onFilesChange = jest.fn();

    render(<FileUpload disabled onFilesChange={onFilesChange} />);

    fireEvent.drop(screen.getByText(/перетащи файл/i).closest("label")!, {
      dataTransfer: { files: [new File(["content"], "file.txt")] },
    });

    expect(onFilesChange).not.toHaveBeenCalled();
  });

  it("connects hint and error to the input", () => {
    render(<FileUpload error="Invalid file" hint="PNG only" />);

    const input = screen.getByLabelText(/перетащи файл/i);
    const hint = screen.getByText("PNG only");
    const error = screen.getByRole("alert");
    const describedBy = input.getAttribute("aria-describedby")?.split(" ");

    expect(describedBy).toEqual(expect.arrayContaining([hint.id, error.id]));
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("forwards its ref to the native input", () => {
    const ref = createRef<HTMLInputElement>();

    render(<FileUpload ref={ref} />);

    expect(ref.current).toBe(screen.getByLabelText(/перетащи файл/i));
  });

  it("shows selected files and clears them", () => {
    const onFilesChange = jest.fn();
    const file = new File([new Uint8Array(2048)], "report.pdf", {
      type: "application/pdf",
    });

    render(<FileUpload onFilesChange={onFilesChange} />);

    const input = screen.getByLabelText(/перетащи файл/i) as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file] } });

    expect(screen.getByText("report.pdf")).toBeInTheDocument();
    expect(screen.getByText("2.0 КБ")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Очистить" }));

    expect(screen.queryByText("report.pdf")).not.toBeInTheDocument();
    expect(input.value).toBe("");
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
  });
});
