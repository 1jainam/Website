import { Editor } from "@tinymce/tinymce-react";

export default function ProfessionalEditor({ value, onChange }) {
  return (
    <Editor
      apiKey="3cym8kbapxf0z04ops2nvm2f6zaa729alg76ff4yvlfueo1k"
      value={value}
      init={{
        height: 420,
        menubar: true,
        branding: false,
        resize: true,

        plugins: [
          "advlist",
          "autolink",
          "lists",
          "link",
          "image",
          "charmap",
          "preview",
          "anchor",
          "searchreplace",
          "visualblocks",
          "code",
          "fullscreen",
          "insertdatetime",
          "media",
          "table",
          "wordcount",
        ],

        toolbar:
          "undo redo | fontfamily fontsize | " +
          "bold italic underline forecolor backcolor | " +
          "alignleft aligncenter alignright alignjustify | " +
          "bullist numlist outdent indent | " +
          "table link image | " +
          "uppercase lowercase | fullscreen preview code",

        font_family_formats:
          "Arial=arial,helvetica,sans-serif;" +
          "Georgia=georgia,palatino;" +
          "Times New Roman=times new roman,times;" +
          "Verdana=verdana,geneva;" +
          "Roboto=roboto,sans-serif",

        font_size_formats: "10px 12px 14px 16px 18px 24px 36px",

        setup: (editor) => {
          editor.ui.registry.addButton("uppercase", {
            text: "UPPER",
            onAction: () => {
              const text = editor.selection.getContent({ format: "text" });
              editor.selection.setContent(text.toUpperCase());
            },
          });

          editor.ui.registry.addButton("lowercase", {
            text: "lower",
            onAction: () => {
              const text = editor.selection.getContent({ format: "text" });
              editor.selection.setContent(text.toLowerCase());
            },
          });
        },
      }}
      onEditorChange={(content) => onChange(content)}
    />
  );
}
