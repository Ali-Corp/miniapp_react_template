import Page, { PageContent, PageHeader } from 'src/components/Page'
import { useCustomNavigate } from 'src/route/useCustomNavigate'

const PageC = () => {
  const { pop } = useCustomNavigate()

  return (
    <Page type="primary" routeTransition="rightToLeft">
      <PageHeader title="Page C" type="primary" onRequestClose={() => pop(1)} />
      <PageContent
        type="primary"
        className="flex size-full flex-1 flex-col items-center justify-center bg-purple-50"
      >
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-purple-600">Page C</h1>
          <p className="mb-8 text-gray-600">This is page C</p>

          <div className="space-y-3">
            <button
              onClick={() => pop(1)}
              className="w-full rounded-lg border-2 border-gray-300 px-6 py-3"
            >
              Back
            </button>
          </div>
        </div>
      </PageContent>
    </Page>
  )
}

export default PageC
