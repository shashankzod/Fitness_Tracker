
export default {
    routes: [
        {
            method: "POST",
            path: "/image-analysis",
            handler: "images-analysis.analyze",
            config: {auth: false},
        }
    ]
}