import MainLayout from "@/layout/MainLayout";

export default function withMainLayout(PageComponent) {
  return function WithMainLayout(props) {
    return (
      <MainLayout>
        <PageComponent {...props} />
      </MainLayout>
    );
  };
}
