import type { Deal } from "../models/deal";

function OpportunityItem({ deal }: { deal: Deal }) {
    const formatDate = (date: Date) => {
        if (!date) return "";
        const d = typeof date === "string" ? new Date(date) : date;
        return d.toLocaleDateString();
    };

    const downloadFile = (fileName: string, fileContent: string) => {
        const byteCharacters = atob(fileContent);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray]);
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);
    };

    const handleDownloadAttachments = () => {
        if (deal.files && deal.files.length > 0) {
            deal.files.forEach(file => {
                downloadFile(file.fileName, Array.isArray(file.fileContent) ? String.fromCharCode(...file.fileContent) : file.fileContent);
            });
        }
    };

    return (
        <tr key={deal.id} className="hover:bg-gradient-to-r from-blue-900 to-purple-900 transition-colors duration-300">
            <td className="px-4 py-3 border-b text-blue-100 font-semibold text-sm">{deal.stage}</td>
            <td
                className="px-4 py-3 border-b text-yellow-100 font-semibold text-sm cursor-pointer"
                title={deal.clientName}
            >
                {deal.clientName.length > 12
                    ? (
                        <>
                            {deal.clientName.slice(0, 12)}
                            <b>...</b>
                        </>
                    )
                    : deal.clientName}
            </td>
            <td
                className="px-4 py-3 border-b text-gray-100 italic text-sm cursor-pointer"
                title={deal.description}
            >
                {deal.description.length > 35
                    ? (
                        <>
                            {deal.description.slice(0, 35)}
                            <b>...</b>
                        </>
                    )
                    : deal.description}
            </td>
            <td
                className="px-4 py-3 border-b text-green-100 font-bold text-sm"
                title={deal.estimatedValue.toLocaleString()}
            >
                {deal.estimatedValue.toLocaleString().length > 12
                    ? (
                        <>
                            ${deal.estimatedValue.toLocaleString().slice(0, 12)}
                            <b>...</b>
                        </>
                    )
                    : `$${deal.estimatedValue.toLocaleString()}`}
            </td>
            <td className="px-4 py-3 border-b text-purple-100 text-sm">{formatDate(deal.estimatedDueDate)}</td>
            <td className="px-4 py-3 border-b text-cyan-100 text-sm font-semibold">{deal.teamName}</td>
            <td className="px-2 py-3 border-b text-center">
                <button
                    type="button"
                    className="bg-gray-800 hover:bg-blue-900 text-white px-2 py-1 rounded transition-colors"
                    title="Download attachment files"
                    onClick={handleDownloadAttachments}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="inline-block w-5 h-5 text-gray-100 hover:text-blue-200 transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                    </svg>
                </button>
            </td>
        </tr>
    );
}

export default OpportunityItem;
