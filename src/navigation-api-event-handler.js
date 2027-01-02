import { MIMEType } from "."
import { tagName } from "./stream-region"


function isstreamRegionElement(element) {
  return element?.tagName == tagName.toUpperCase()
}

function getstreamRegionFromID(id) {
  const target = document.getElementById(id)
  if (isstreamRegionElement(target)) {
    return target
  } else {
    return null
  }
}

function getstreamRegionFromElement(element) {
  let target

  if (element.dataset.streamRegion == undefined) {
    if (element.form) {
      return getstreamRegionFromElement(element.form)
    }
    return null;
  }

  target = (
    getstreamRegionFromID(element.dataset.streamRegion) ||
    element.closest(tagName)
  )

  if (isstreamRegionElement(target)) {
    return target
  } else {
    return null
  }
}

async function fetchStreamedResponse(navigationEvent, streamRegion) {
  const formData = navigationEvent.formData
  let method

  if (formData) {
    method = "POST"
  } else {
    method = "GET"
  }

  navigationEvent.intercept({
    focusReset: 'manual',
    scroll: 'manual',
    async handler() {
      try {
        const response = await fetch(navigationEvent.destination.url, {
          headers: { "Accept": MIMEType },
          method: method,
          body: formData,
          signal: navigationEvent.signal
        })

        return await response.body.pipeThrough(new TextDecoderStream()).pipeTo(streamRegion.streamAppendHTMLUnsafe())
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        // we attempted a fetch, so we should have the controller "redirect back" to the current entry, as a replace event
        // controller.redirect(navigation.currentEntry.url, {
        //   state: "streamed-response",
        //   history: "replace"
        // })
      }
    },

    // async handler() {
    //   const newHTML = `<p>This is a new paragraph</p>
    //                    <script src=script.js></script>`;
    //   console.debug(target)
    //   streamRegion.setHTMLUnsafe(newHTML, {runScripts: true});
    // }
  })
}

const handler = async function (event) {
  if (!event.canIntercept) { return }
  if (event.navigationType != `push`) { return }
  if (event.downloadRequest || event.hashChange) { return }

  const sourceElement = event.sourceElement
  let target

  if (sourceElement) {
    target = getstreamRegionFromElement(sourceElement)
    if(!target) { return }
  } else {
    if (!event.info.streamRegion) { return }
    target = getstreamRegionFromID(event.info.streamRegion)
  }

  await fetchStreamedResponse(event, target)
}


navigation.addEventListener(`navigate`, handler)
