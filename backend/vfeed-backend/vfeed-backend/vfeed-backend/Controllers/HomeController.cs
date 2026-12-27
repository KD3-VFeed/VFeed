using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;
using vfeed_backend.Models;

namespace vfeed_backend.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return Content("VFeed API is running.");
        }
    }
}
