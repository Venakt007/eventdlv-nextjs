import MainLayout from "@/layout/MainLayout";

export default function withAuthLayout(PageComponent) {
  return function WithAuthLayout(props) {
    return (
      <MainLayout>
        <PageComponent {...props} />
      </MainLayout>
    );
  };
}
